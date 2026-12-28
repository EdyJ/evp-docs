# Damage and repair

`VehicleDamage` on the vehicle root dents the body on impacts and, optionally, bends the parts that change the handling. The package vehicles have it.

!!! example "Image: Dented Sport Coupe"

    The Sport Coupe after hitting a wall at speed: the front dented, the front wheels slightly turned out.

    `docs/img/guides/damage-sport-coupe.png`

## Meshes, Colliders and Nodes

`VehicleDamage` deforms three lists. Any of them may stay empty.

**Meshes**
:   The `MeshFilter`s of the body to dent: body, hood, doors. Leave out the wheels.

**Colliders**
:   The `MeshCollider`s of the body. The collision shape deforms too, so later contacts use the dented shape. Affects the handling slightly, and costs time on each impact.

**Nodes**
:   Transforms displaced and rotated by nearby impacts. With the `WheelCollider` transforms, damage changes the handling noticeably. Other parts can follow the impacts too: the Sport Coupe includes its steering wheel.

!!! example "Image: VehicleDamage Inspector"

    The VehicleDamage Inspector of the Sport Coupe: one mesh, two colliders, and the four wheel colliders and the steering wheel in Nodes.

    `docs/img/guides/vehicle-damage-inspector.png`

## Set up damage

1. Add **VehicleDamage** to the vehicle root.
2. Drag the body objects with a Mesh Filter onto **Meshes**.
3. Optional: drag the body Mesh Colliders onto **Colliders**.
4. Optional: drag the `WheelCollider` objects onto **Nodes**.
5. Enable **Read/Write** in the models of those meshes (below).
6. Enter Play mode and drive into a wall.

For damage with no effect on the handling, leave **Colliders** and **Nodes** empty.

## Read/Write

`VehicleDamage` reads and rewrites the vertices of the meshes in **Meshes** and **Colliders**. Unity allows it only when the model has **Read/Write** enabled.

1. Select the model asset of the vehicle in the Project window.
2. In the **Model** tab of the import settings, enable **Read/Write**.
3. Click **Apply**.

## Amount of damage

**Min Velocity**
:   m/s. Impacts below this speed do no damage. Default 1. The Sport Coupe uses 2.5.

**Multiplier**
:   Scales the deformation of each impact. Default 1.

**Damage Radius**
:   m. Vertices and nodes within this distance of the impact are displaced. Default 1.

**Max Displacement**
:   m. Largest displacement of a vertex or node from its original position. Default 0.5.

**Max Vertex Fracture**
:   m. Random displacement of each vertex and node. High values open holes in the mesh. Default 0.1.

**Node Damage Radius**
:   m. Nodes are rotated only by impacts within this distance. With the wheel colliders as nodes, this affects the handling the most. Default 0.5.

**Max Node Rotation**
:   Degrees. Largest total rotation of a node. Default 14.

**Node Rotation Rate**
:   Degrees. Largest rotation of a node per impact. Default 10.

**Vertex Repair Rate**
:   m/s. Speed at which vertices and nodes return to their positions during a repair. Default 0.1.

If the vehicle becomes undrivable after a few hits, lower **Node Damage Radius** and **Max Node Rotation**, or remove the wheel colliders from **Nodes**.

The damage values `VehicleDamage` exposes to scripts are levels, not percentages. `meshDamage` and `nodeDamage` add up with each impact, with no upper limit. All of them return to 0 when the vehicle is repaired. To build vehicle health on top of them, see [Impacts, damage and vehicle health](../../scripting/impacts-damage.md#vehicle-health).

## Repair

- The Repair action of `VehicleInput` (<kbd>R</kbd>, gamepad Select) starts a gradual repair at **Vertex Repair Rate**. When the vertices are back, the nodes and colliders return to their exact original state.
- From scripts, `Repair` repairs gradually and `RepairImmediate` at once.

## Impacts cause lag

Deforming **Colliders** recomputes their collision meshes on each impact, which is expensive. If impacts cause a noticeable lag, remove the colliders from **Colliders**: the meshes still dent.

## See also

- [VehicleDamage](../../components/vehicle-damage.md)
- [Impacts, damage and vehicle health](../../scripting/impacts-damage.md)
- [Create a vehicle from a 3D model](../vehicles/create-vehicle.md)
