# VehicleVisualEffects

Turns the steering wheel with the steering and switches the brake lights with the brake input. Goes on the vehicle root, with `VehicleController`.

!!! example "Image: VehicleVisualEffects Inspector"

    The VehicleVisualEffects Inspector of a shipped vehicle, with the steering wheel and brake light references assigned.

    `docs/img/components/vehicle-visual-effects-inspector.png`

## Steering wheel

**Steering Wheel** (`steeringWheel`)
:   Transform of the steering wheel model, rotated around its local Z axis. Empty: no steering wheel animation.

**Degrees Of Rotation** (`degreesOfRotation`)
:   Degrees. Total lock-to-lock rotation of the steering wheel: half of it to each side at the maximum steer angle.

## Brake lights

The material slot switches to **Brakes On Material** while the brake input is above 0.05, and back to **Brakes Off Material** when released.

**Brakes Renderer** (`brakesRenderer`)
:   Renderer holding the brake light material. Empty: no brake lights.

**Brakes Material Index** (`brakesMaterialIndex`)
:   Index of the material slot in **Brakes Renderer** that is swapped.

**Brakes On Material** (`brakesOnMaterial`)
:   Material of the slot while braking.

**Brakes Off Material** (`brakesOffMaterial`)
:   Material of the slot while not braking.

## Guides

- [Brake lights, steering wheel and nitro](../guides/effects/lights-steering-nitro.md)

## API

`VehicleVisualEffects` has no public members other than its Inspector fields.
