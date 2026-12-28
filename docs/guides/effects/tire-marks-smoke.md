# Tire marks and smoke

`VehicleTireEffects` on the vehicle draws tire marks and emits smoke or dust where the tires slip or roll. The surface under each wheel decides which `TireMarksRenderer` and `TireParticleEmitter` draw them ([Ground materials](ground-materials.md)).

!!! example "Image: Tire marks and smoke"

    The Sport Coupe after a handbrake turn: dark skid marks and smoke on asphalt, and trails and dust on sand.

    `docs/img/guides/tire-marks-smoke.png`

## Set up marks and smoke on a vehicle

1. Make sure the scene has the `Ground Materials` prefab, or a `GroundMaterialManager` whose entries have a **Marks Renderer** and a **Particle Emitter**.
2. Add **VehicleTireEffects** to the vehicle root. The package vehicles have it.
3. Set **Tire Width** to the width of the tires.
4. Enter Play mode and do a handbrake turn on asphalt: the tires leave marks, and smoke after some time sliding.

**Tire Width**
:   m. Width of the marks, and spread of the particles. Default 0.2. The Sport Coupe uses 0.42.

**Min Slip**, **Max Slip**
:   m/s. Tire slip where the marks and the smoke start, and where they reach full intensity. Default 1 / 5.

**Intensity**
:   0 – 2. Darkness of the marks. Default 1.

**Update Interval**
:   s. Time between mark segments. Default 0.02.

**Min Intensity Time**, **Max Intensity Time**
:   s. Time skidding before the smoke starts, and before it reaches full intensity. Default 0.5 / 6.

**Limit Intensity Time**
:   s. Most skidding time accumulated. It decreases while the tire doesn't skid, so a new skid soon after smokes sooner. Default 10.

Marks are drawn only on colliders without a rigidbody.

## Tire marks

Each `TireMarksRenderer` builds one mesh with the marks of all vehicles on its surfaces. The `Ground Materials` prefab has three, as children: `Skidmarks Renderer`, `Offroad Trails Renderer` and `Sand Marks Renderer`. To add a kind of mark, add a child with **TireMarksRenderer** and assign its **Material**. The package materials are in `Assets/EVP6/Art/Visual Effects/Tire marks`.

**Mode**
:   Pressure And Skid: marks only where the tire slips, as skid marks on asphalt. Pressure Only: marks wherever the tire rolls, as trails on soft ground.

**Pressure Boost**
:   0 – 1. Raises the intensity of the marks at low tire load.

**Max Marks**
:   10 – 16000. Mark segments the renderer can show. The oldest ones are replaced. Default 3000; the `Ground Materials` renderers use 4000 and 6000.

**Min Distance**
:   m. Shortest distance between two consecutive marks. Default 0.1.

**Ground Offset**
:   m. Height of the marks above the surface. Default 0.02.

**Texture Offset Y**
:   UV adjustment for the continuity of the texture. Default 0.05.

**Fade Out Range**
:   0 – 1. Share of the oldest marks that fade out. Default 0.5.

**Material**
:   Material of the marks.

The renderer moves itself to the scene origin when enabled.

## Marks under road meshes

Marks are placed on the collider the wheel touches, **Ground Offset** above it. When a visible road mesh sits above that collider, the marks are hidden under the road.

- Raise **Ground Offset** of the renderer until the marks show over the road.
- Or give the road mesh its own collider, so the wheels touch it.

If no marks appear at all, check that the vehicle has `VehicleTireEffects`, that the entry of the surface has a **Marks Renderer**, and that the slip exceeds **Min Slip**.

## Smoke and dust

A `TireParticleEmitter` drives the `ParticleSystem` in its GameObject: it stops the system and emits each particle itself. The `Ground Materials` prefab has `Smoke Emitter` and `Dust Emitter`. To add an effect, add a child with a **Particle System** and a **TireParticleEmitter**.

**Mode**
:   Pressure And Skid: emits where the tire slips, as smoke. Pressure And Velocity: emits with the speed of the wheel over the ground, as dust.

**Emission Rate**
:   Particles per second. Default 10.

**Emission Shuffle**
:   0 – 1. Randomness of the emission times.

**Max Lifetime**
:   s. Longest particle life. Longer-lived particles are also larger. Default 7.

**Min Velocity**, **Max Velocity**
:   m/s. Speed range where the particles of Pressure And Velocity grow from no lifetime to **Max Lifetime**. Default 1 / 15.

**Tire Velocity Ratio**
:   0 – 1. Share of the tire slip velocity added to the velocity of the particles. Default 0.5.

**Color 1**, **Color 2**, **Random Color**
:   Particle color: **Color 1**, or a random color between both with **Random Color**.

## Performance

Tire marks and smoke are the costliest part of a vehicle. On mobile and with many vehicles:

- Lower **Max Marks** of the renderers, and **Emission Rate** and **Max Lifetime** of the emitters.
- Disable `VehicleTireEffects` on distant vehicles.

See [Many vehicles and performance](../../scripting/recipes/performance.md#tire-marks-and-smoke).

!!! warning "Built-In render pipeline"

    In the Built-In render pipeline the tire marks don't receive shadows, and the smoke and dust cast solid square shadows. This is a known limitation: see [Troubleshooting](../../faq/troubleshooting.md#built-in-render-pipeline-tire-marks-have-no-shadows-smoke-and-dust-cast-square-shadows) for the workaround.

## See also

- [Ground materials](ground-materials.md)
- [VehicleTireEffects](../../components/vehicle-tire-effects.md)
- [TireMarksRenderer](../../components/tire-marks-renderer.md)
- [TireParticleEmitter](../../components/tire-particle-emitter.md)
