# VehicleDamage

Deforms the vehicle on impacts: dents its meshes, deforms its mesh colliders, and displaces and rotates other transforms (nodes). Repairs it gradually or at once. Goes on the vehicle root, with `VehicleController`.

- It enables [`processContacts`](vehicle-controller.md#processcontacts) on the `VehicleController` to receive its impacts.
- The meshes are read on the central processing unit (CPU): enable **Read/Write** in their model import settings.
- The lists are read when the component is enabled. Changes to them take effect the next time it is enabled.
- A missing mesh in **Meshes** or **Colliders** disables the deformation of that list, with a Console warning.
- Disabling the component restores the original meshes, colliders and nodes.

!!! example "Image: VehicleDamage Inspector"

    The VehicleDamage Inspector of a shipped vehicle, with Meshes, Colliders and Nodes expanded.

    `docs/img/components/vehicle-damage-inspector.png`

**Meshes** (`meshes`)
:   `MeshFilter`s deformed on impacts: visible dents.

**Colliders** (`colliders`)
:   `MeshCollider`s deformed on impacts. The collision shape changes, which affects handling slightly. Each impact rebuilds the deformed collider meshes. The center of mass is kept.

**Nodes** (`nodes`)
:   Transforms displaced and rotated by nearby impacts. With the `WheelCollider` transforms, impacts greatly affect the handling.

**Min Velocity** (`minVelocity`)
:   m/s. Minimum relative velocity between the bodies at the contact point to deform.

**Multiplier** (`multiplier`)
:   Scale of the deformation produced by the impact velocity.

**Damage Radius** (`damageRadius`)
:   m. Vertices and nodes within this distance of the impact point are displaced, more the closer they are.

**Max Displacement** (`maxDisplacement`)
:   m. Limit of the displacement of each vertex and node from its original position.

**Max Vertex Fracture** (`maxVertexFracture`)
:   m. Random displacement of this length, in a random direction, added to each affected vertex and node on each impact. High values may open visible holes in the mesh.

**Node Damage Radius** (`nodeDamageRadius`)
:   m. Nodes within this distance of the impact point are also rotated at random. With `WheelCollider` transforms as nodes, this greatly affects the handling.

**Max Node Rotation** (`maxNodeRotation`)
:   Degrees. Limit of the rotation of a node around each axis in a single impact.

**Node Rotation Rate** (`nodeRotationRate`)
:   Degrees. Maximum random rotation of a node in a single impact, decreasing with the distance to the impact point.

**Vertex Repair Rate** (`vertexRepairRate`)
:   m/s. Speed at which vertices and nodes return to their original positions in a gradual repair. Nodes rotate back at 50 times this value, in degrees per second.

## Guides

- [Damage and repair](../guides/effects/damage.md)
- [Impacts, damage and vehicle health](../scripting/impacts-damage.md)

## API

`meshDamage` and `nodeDamage` grow with each impact; `colliderDamage` measures the last impact. They are levels, not percentages. They return to 0 with [`RepairImmediate()`](#repairimmediate), when a gradual [`Repair()`](#repair) completes, and when the component is disabled.

`Repair()` { #repair }
:   `void Repair()`. Starts a gradual repair at **Vertex Repair Rate**. Meshes and nodes move back progressively; when they reach their original state, nodes and colliders are restored exactly and the damage values return to 0. The **Repair Action** of [VehicleInput](vehicle-input.md#input-actions) calls it.

`RepairImmediate()` { #repairimmediate }
:   `void RepairImmediate()`. Restores the meshes, colliders and nodes at once, and returns the damage values to 0.

`isRepairing` { #isrepairing }
:   `bool`, read-only. A gradual repair is in progress.

`meshDamage` { #meshdamage }
:   `float`, read-only. Damage level of the meshes: the mean displacement of the affected vertices, in m, added up over the meshes and the impacts.

`colliderDamage` { #colliderdamage }
:   `float`, read-only. Damage level of the colliders: the mean displacement of the affected collider vertices, in m, added up over the colliders, in the last impact only.

`nodeDamage` { #nodedamage }
:   `float`, read-only. Damage level of the nodes: their displacement, in m, plus their rotation, in units of 45°, added up over the impacts.
