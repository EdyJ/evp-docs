# VehicleTireEffects

Draws tire marks and emits tire particles (smoke, dust) from the wheels. Goes on the vehicle root, with `VehicleController`.

- The [TireMarksRenderer](tire-marks-renderer.md) and the [TireParticleEmitter](tire-particle-emitter.md) of each wheel come from the entry of the ground material under it, in [GroundMaterialManager](ground-material-manager.md#ground-materials).
- No marks are drawn on colliders that belong to a rigidbody.

!!! example "Image: VehicleTireEffects Inspector"

    The VehicleTireEffects Inspector of a shipped vehicle.

    `docs/img/components/vehicle-tire-effects-inspector.png`

**Tire Width** (`tireWidth`)
:   m. Width of the marks. The particles are emitted at half this height above the contact, spread at random within this radius.

**Min Slip** (`minSlip`)
:   m/s. Combined tire slip where the skid intensity of marks and particles starts.

**Max Slip** (`maxSlip`)
:   m/s. Combined tire slip of full skid intensity.

## Tire marks

**Intensity** (`intensity`)
:   0 – 2. Opacity multiplier of the marks, applied to the load of the wheel.

**Update Interval** (`updateInterval`)
:   s. Time between mark segments while a wheel is drawing marks.

## Smoke

Applies to the particle emitters in [`PressureAndSkid`](tire-particle-emitter.md#mode) mode. Each tire accumulates a skid time while it slips, faster with more slip and load, and loses it at 1 s per second while it doesn't. The emission ramps up with that time.

**Min Intensity Time** (`minIntensityTime`)
:   s. Skid time where the smoke starts.

**Max Intensity Time** (`maxIntensityTime`)
:   s. Skid time of full smoke.

**Limit Intensity Time** (`limitIntensityTime`)
:   s. Maximum skid time accumulated: it limits how long a tire takes to cool down.

## Guides

- [Tire marks and smoke](../guides/effects/tire-marks-smoke.md)
- [Ground materials](../guides/effects/ground-materials.md)

## API

`VehicleTireEffects` has no public members other than its Inspector fields.
