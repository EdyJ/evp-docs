# TireParticleEmitter

Emits tire particles, such as smoke or dust, through the `ParticleSystem` on its GameObject. Goes on its own scene GameObject, referenced by the **Particle Emitter** of the entries of [GroundMaterialManager](ground-material-manager.md#ground-materials). The `Ground Materials` prefab has two as children: `Smoke Emitter` and `Dust Emitter`. [VehicleTireEffects](vehicle-tire-effects.md) on each vehicle drives the emission.

- Requires a `ParticleSystem` on the same GameObject. Adding the component adds one.
- The component stops the particle system when enabled, and emits each particle itself, setting its position, velocity, lifetime, size, rotation and color. Longer-lived particles are larger.

!!! example "Image: TireParticleEmitter Inspector"

    The TireParticleEmitter Inspector of `Smoke Emitter` in the `Ground Materials` prefab, with its ParticleSystem collapsed.

    `docs/img/components/tire-particle-emitter-inspector.png`

**Mode** (`mode`)
:   What the lifetime of the particles depends on. See [`Mode`](#mode).

**Emission Rate** (`emissionRate`)
:   Particles per second, per wheel.

**Emission Shuffle** (`emissionShuffle`)
:   0 – 1. Random variation of the time between emissions, as a fraction of the interval.

**Max Lifetime** (`maxLifetime`)
:   s. Particle lifetime at full intensity. Each particle varies between 0.6 and 1.4 times its base lifetime.

**Min Velocity**, **Max Velocity** (`minVelocity`, `maxVelocity`)
:   m/s. `PressureAndVelocity` mode only: speed range where the lifetime grows from 0 to full. The speed is the wheel's speed plus the tire's slip speed.

**Tire Velocity Ratio** (`tireVelocityRatio`)
:   0 – 1. Fraction of the tire's slip velocity added to the initial velocity of the particles, on top of 0.9 times the wheel's velocity.

**Color 1** (`Color1`)
:   Color of the particles.

**Color 2**, **Random Color** (`Color2`, `randomColor`)
:   With **Random Color**, each particle takes a random color between **Color 1** and **Color 2**.

## Guides

- [Tire marks and smoke](../guides/effects/tire-marks-smoke.md)
- [Ground materials](../guides/effects/ground-materials.md)

## API

`EmitParticle()` { #emitparticle }
:   `float EmitParticle(Vector3 position, Vector3 wheelVelocity, Vector3 tireVelocity, float pressureRatio, float intensityRatio, float lastParticleTime)`. Emits at `position` the particles due at **Emission Rate** since `lastParticleTime`. `VehicleTireEffects` calls it for each wheel.

    - `wheelVelocity`, `tireVelocity`: m/s. Velocity of the wheel, and slip velocity of the tire.
    - `pressureRatio`, `intensityRatio`: 0 to 1. Scale the lifetime; `intensityRatio` only in `PressureAndSkid` mode.
    - `lastParticleTime`: the value the previous call for the same wheel returned. A negative value starts a new sequence, which emits at once.
    - Returns the value to pass as `lastParticleTime` in the next call, or −1 when the lifetime is zero or the component is disabled.

`Mode` { #mode }
:   Enum. Values of **Mode**:

    - `PressureAndSkid`: lifetime from the tire load and the skid intensity. For smoke. `VehicleTireEffects` ramps the intensity up with the time the tire has been skidding.
    - `PressureAndVelocity`: lifetime from the tire load and the speed, between **Min Velocity** and **Max Velocity**. For dust.
