# Tire marks and smoke

`VehicleTireEffects` on the vehicle draws tire marks and emits smoke or dust where the tires slip or roll. The surface under each wheel decides which `TireMarksRenderer` and `TireParticleEmitter` draw them ([Ground materials](ground-materials.md#surface-entries)).

!!! example "Image: Tire marks and smoke"

    The Sport Coupe after a handbrake turn: dark skid marks and smoke on asphalt, and trails and dust on sand.

    `docs/img/guides/tire-marks-smoke.png`

## Set up marks and smoke on a vehicle

1. Make sure the scene has the `Ground Materials` prefab, or a `GroundMaterialManager` whose entries have a **Marks Renderer** and a **Particle Emitter**.
2. Add **VehicleTireEffects** to the vehicle root. The package vehicles have it.
3. Set **Tire Width** to the width of the tires. The Sport Coupe vehicles use 0.42, the L200 vehicles 0.2.
4. Enter Play mode and do a handbrake turn on asphalt: the tires leave marks, and smoke after some time sliding.

The settings of `VehicleTireEffects` are in [VehicleTireEffects](../../components/vehicle-tire-effects.md): **Tire Width** and the slip range at the top, then the [Tire marks](../../components/vehicle-tire-effects.md#tire-marks) and [Smoke](../../components/vehicle-tire-effects.md#smoke) groups.

- Marks and smoke at less slip: lower **Min Slip**.
- Smoke sooner in a skid: lower **Min Intensity Time**.

Marks are drawn only on colliders without a rigidbody.

## Tire marks

Each `TireMarksRenderer` builds one mesh with the marks of all vehicles on its surfaces. The `Ground Materials` prefab has three, as children: `Skidmarks Renderer`, `Offroad Trails Renderer` and `Sand Marks Renderer`. To add a kind of mark, add a child with **TireMarksRenderer** and assign its **Material**. The package materials are in `Assets/EVP6/Art/Visual Effects/Tire marks`. The settings are in [TireMarksRenderer](../../components/tire-marks-renderer.md).

- Skid marks on asphalt: **Mode** Pressure And Skid, as `Skidmarks Renderer`.
- Trails on soft ground: **Mode** Pressure Only, as `Offroad Trails Renderer` and `Sand Marks Renderer`.
- Longer-lasting marks: raise **Max Marks**. The `Ground Materials` renderers use 4000 and 6000.

## Marks under road meshes

Marks are placed on the collider the wheel touches, **Ground Offset** above it. When a visible road mesh sits above that collider, the marks are hidden under the road.

- Raise **Ground Offset** of the [TireMarksRenderer](../../components/tire-marks-renderer.md) until the marks show over the road.
- Or give the road mesh its own collider, so the wheels touch it.

If no marks appear at all, check that the vehicle has `VehicleTireEffects`, that the entry of the surface has a **Marks Renderer**, and that the slip exceeds **Min Slip** of [VehicleTireEffects](../../components/vehicle-tire-effects.md).

## Smoke and dust

A `TireParticleEmitter` drives the `ParticleSystem` in its GameObject: it stops the system and emits each particle itself. The `Ground Materials` prefab has `Smoke Emitter` and `Dust Emitter`. To add an effect, add a child with a **Particle System** and a **TireParticleEmitter**. The settings are in [TireParticleEmitter](../../components/tire-particle-emitter.md).

- Smoke where the tire slips: **Mode** Pressure And Skid, as `Smoke Emitter`.
- Dust with the speed of the wheel over the ground: **Mode** Pressure And Velocity, as `Dust Emitter`.
- Particles in two colors: enable **Random Color** and set **Color 1** and **Color 2**.

## Performance

Tire marks and smoke are the costliest part of a vehicle. On mobile and with many vehicles:

- Lower **Max Marks** of each [TireMarksRenderer](../../components/tire-marks-renderer.md), and **Emission Rate** and **Max Lifetime** of each [TireParticleEmitter](../../components/tire-particle-emitter.md).
- Disable `VehicleTireEffects` on distant vehicles.

See [Many vehicles and performance](../../scripting/recipes/performance.md#tire-marks-and-smoke).

!!! warning "Built-In render pipeline"

    In the Built-In render pipeline the tire marks don't receive shadows, and the smoke and dust cast solid square shadows. This is a known limitation: see [Troubleshooting](../../faq/troubleshooting.md#built-in-render-pipeline-tire-marks-have-no-shadows-smoke-and-dust-cast-square-shadows) for the workaround.

## See also

- [Ground materials](ground-materials.md)
- [VehicleTireEffects](../../components/vehicle-tire-effects.md)
- [TireMarksRenderer](../../components/tire-marks-renderer.md)
- [TireParticleEmitter](../../components/tire-particle-emitter.md)
