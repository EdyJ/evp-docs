# VehicleRandomInput

Drives the vehicle at random, writing its steering, throttle and brake inputs. Goes on the vehicle root, with `VehicleController`.

- It writes `steerInput`, `throttleInput`, `brakeInput` and `handbrakeInput` every frame. Remove or disable [VehicleInput](vehicle-input.md) on the same vehicle.
- It takes decisions blindly: it doesn't look at the road or at obstacles.
- At rest, the chance of reversing rises.
- A front or rear collision brings the next throttle decision forward by half **Throttle Interval**; a side collision brings the next steering decision forward by half **Steer Interval**.
- Its source, `Assets/EVP6/Scripts/VehicleRandomInput.cs`, is a short template for a custom input or AI script.

!!! example "Image: VehicleRandomInput Inspector"

    The VehicleRandomInput Inspector with its default values.

    `docs/img/components/vehicle-random-input-inspector.png`

**Steer Interval** (`steerInterval`)
:   s. Mean time between steering decisions.

**Steer Interval Tolerance** (`steerIntervalTolerance`)
:   s. Random variation, ±, of **Steer Interval**.

**Steer Change Rate** (`steerChangeRate`)
:   1/s. How fast the steering input moves toward each new value.

**Steer Straight Random** (`steerStraightRandom`)
:   0 – 1. Chance of steering straight at each decision. Otherwise the steering is a random value to either side.

**Throttle Interval** (`throttleInterval`)
:   s. Mean time between throttle decisions.

**Throttle Interval Tolerance** (`throttleIntervalTolerance`)
:   s. Random variation, ±, of **Throttle Interval**.

**Throttle Change Rate** (`throttleChangeRate`)
:   1/s. How fast the throttle input moves toward each new value. The brake is applied at once.

**Throttle Forward Random** (`throttleForwardRandom`)
:   0 – 1. Chance of a random forward throttle at each decision. Otherwise it brakes at random, or reverses below 0.5 m/s.

## Guides

- [Several vehicles](../get-started/multiple-vehicles.md)
- [Drive a vehicle from code](../scripting/drive-from-code.md)

## API

`VehicleRandomInput` has no public members other than its Inspector fields.
