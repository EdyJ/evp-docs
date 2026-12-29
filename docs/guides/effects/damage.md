# Damage and repair

`VehicleDamage` on the vehicle root dents the body on impacts and, optionally, bends the parts that change the handling. The package vehicles have it.

!!! example "Image: Dented Sport Coupe"

    The Sport Coupe after hitting a wall at speed: the front dented, the front wheels slightly turned out.

    `docs/img/guides/damage-sport-coupe.png`

## Meshes, Colliders and Nodes

`VehicleDamage` deforms three lists, the fields at the top of [VehicleDamage](../../components/vehicle-damage.md). Any of them may stay empty.

- **Meshes**: body, hood and doors. Leave out the wheels.
- **Colliders**: the body `MeshCollider`s. Each one adds time to every impact: see [Impacts cause lag](#impacts-cause-lag).
- **Nodes**: the `WheelCollider` transforms, for damage that changes the handling, and parts such as the steering wheel, as in `Sport Coupe`.

!!! example "Image: VehicleDamage Inspector"

    The VehicleDamage Inspector of the Sport Coupe: one mesh, two colliders, and the four wheel colliders and the steering wheel in Nodes.

    `docs/img/guides/vehicle-damage-inspector.png`

## Set up damage

1. Add **VehicleDamage** to the vehicle root.
2. Drag the body objects with a Mesh Filter onto **Meshes**, at the top of [VehicleDamage](../../components/vehicle-damage.md).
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

The amount of damage is set by the fields below the lists in [VehicleDamage](../../components/vehicle-damage.md).

- Light knocks without dents: raise **Min Velocity**. The package vehicles use 2.25 to 2.5 m/s.
- Holes in the mesh: lower **Max Vertex Fracture**.
- Vehicle undrivable after a few hits: lower **Node Damage Radius** and **Node Rotation Rate** for less rotation of the nodes, and **Max Displacement** for less offset, which also limits the body dents. Or remove the wheel colliders from **Nodes**.

The damage values `VehicleDamage` exposes to scripts are levels, not percentages. `meshDamage` and `nodeDamage` add up with each impact, with no upper limit. All of them return to 0 when the vehicle is repaired. To build vehicle health on top of them, see [Impacts, damage and vehicle health](../../scripting/impacts-damage.md#vehicle-health).

## Repair

- The Repair action of `VehicleInput` (<kbd>R</kbd>, gamepad Select) starts a gradual repair at **Vertex Repair Rate** of [VehicleDamage](../../components/vehicle-damage.md). When the vertices are back, the nodes and colliders return to their exact original state.
- From scripts, `Repair` repairs gradually and `RepairImmediate` at once.

## Impacts cause lag

Deforming **Colliders** recomputes their collision meshes on each impact, which is expensive. If impacts cause a noticeable lag, remove the colliders from **Colliders** of [VehicleDamage](../../components/vehicle-damage.md): the meshes still dent.

## See also

- [VehicleDamage](../../components/vehicle-damage.md)
- [Impacts, damage and vehicle health](../../scripting/impacts-damage.md)
- [Create a vehicle from a 3D model](../vehicles/create-vehicle.md)
