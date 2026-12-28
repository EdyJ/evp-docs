# GroundMaterialManager

Defines the ground surfaces of the scene. Each entry maps a `PhysicsMaterial` to a grip, a drag, a surface type, and the tire marks and particles drawn on it. Goes on a scene GameObject, one per scene; the `Ground Materials` prefab in `Assets/EVP6/Prefabs` holds it, with the marks renderers and particle emitters of the shipped entries as children.

- Each grounded wheel takes the `PhysicsMaterial` of the collider under it and uses the entry with that **Physic Material**. Colliders without a physics material use the entry with an empty **Physic Material**.
- With no matching entry, or no manager, the wheel uses the **Default Ground Grip** and **Default Ground Drag** in the [Wheel contact](vehicle-controller.md#wheel-contact) settings of `VehicleController`, and draws no marks or particles.
- The vehicle body's impacts and drags against a collider use the **Surface Type** of its entry.
- Vehicles find the manager when they are enabled: it must be in the scene before them.

!!! example "Image: GroundMaterialManager Inspector"

    The GroundMaterialManager Inspector of the `Ground Materials` prefab, with Ground Materials and one entry expanded.

    `docs/img/components/ground-material-manager-inspector.png`

## Ground Materials

The list of surfaces (`groundMaterials`). Entries added to an empty list start with the default values. Each entry:

**Physic Material** (`physicMaterial`)
:   The `PhysicsMaterial` that identifies the surface. Empty: colliders without a physics material.

**Grip** (`grip`)
:   Multiplier of the tire friction on this surface. 1 keeps the vehicle's own tire friction.

**Drag** (`drag`)
:   Resistance of the surface against the tires, growing with the speed and the tire load. 0: none.

**Marks Renderer** (`marksRenderer`)
:   [TireMarksRenderer](tire-marks-renderer.md) that draws the tire marks on this surface. Empty: no marks.

**Particle Emitter** (`particleEmitter`)
:   [TireParticleEmitter](tire-particle-emitter.md) that emits the tire particles on this surface. Empty: no particles.

**Surface Type** (`surfaceType`)
:   Selects the sounds and effects of the surface. See [`SurfaceType`](#groundmaterial-surfacetype).

## Guides

- [Ground materials](../guides/effects/ground-materials.md)
- [Tire marks and smoke](../guides/effects/tire-marks-smoke.md)

## API

`GetGroundMaterial()` { #getgroundmaterial }
:   `GroundMaterial GetGroundMaterial(PhysicsMaterial physicMaterial)`. Returns the first entry whose **Physic Material** is `physicMaterial`, or null. A null `physicMaterial` matches the entry with an empty **Physic Material**.

### `GroundMaterial`

Serializable class of each entry of [Ground Materials](#ground-materials): `physicMaterial`, `grip`, `drag`, `marksRenderer`, `particleEmitter`, `surfaceType`.

Each wheel exposes the entry under it in [`wheelData[].groundMaterial`](vehicle-controller.md#wheeldata-groundmaterial) of `VehicleController`. Without a `GroundMaterialManager` in the scene, the vehicle leaves that field as it is, so a script can supply the entries.

`SurfaceType` { #groundmaterial-surfacetype }
:   Enum. Values of **Surface Type**. Used by [VehicleAudio](vehicle-audio.md) and by the impacts of the vehicle body. A wheel with no ground material counts as `Hard`.

    - `Hard`: tire skid audio in [Wheels](vehicle-audio.md#wheels), hard impacts, hard body drag and body scratches in [Impacts](vehicle-audio.md#impacts) and [Drags](vehicle-audio.md#drags).
    - `Soft`: off-road rumble in [Wheels](vehicle-audio.md#wheels), soft impacts and soft body drag.
