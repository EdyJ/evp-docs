# VehicleNitro

Boost that pushes the vehicle forward. Goes on the vehicle root, with the `Rigidbody`. [VehicleInput](vehicle-input.md) on the vehicle drives it from its **Nitro Action**, in [Input Actions](vehicle-input.md#input-actions).

!!! example "Image: VehicleNitro Inspector"

    The VehicleNitro Inspector with its default values.

    `docs/img/components/vehicle-nitro-inspector.png`

**Mode** (`mode`)
:   How the boost is applied. See [`Mode`](#mode).

**Value** (`value`)
:   m/s² in `Acceleration` mode; m/s added per press in `Impulse` mode. Applied along the vehicle's forward direction, regardless of its mass.

**Max Velocity** (`maxVelocity`)
:   m/s. No boost at or above this speed.

## Guides

- [Brake lights, steering wheel and nitro](../guides/effects/lights-steering-nitro.md)

## API

`nitroInput` { #nitroinput }
:   `bool`. State of the nitro button. `VehicleInput` writes it every physics step, so set it from a script only on vehicles without `VehicleInput`.

`Mode` { #mode }
:   Enum. Values of **Mode**:

    - `Acceleration`: pushes the vehicle while `nitroInput` is held.
    - `Impulse`: one velocity kick each time `nitroInput` turns true.
