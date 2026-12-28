# VehicleInput

Reads the player's input from Input System actions and writes it to the [Vehicle Controls](vehicle-controller.md#vehicle-controls) of a `VehicleController`: steering, throttle, brake and handbrake. It also resets the vehicle, repairs its damage and fires its nitro.

- Goes on the vehicle root, or on the [VehicleManager](vehicle-manager.md) object to drive whichever vehicle is selected.
- Requires the Input System package, with **Active Input Handling** set to **Input System Package (New)** or **Both**.
- Disabling the component sets the inputs of the vehicle to zero and releases the nitro.

!!! example "Image: VehicleInput Inspector"

    The VehicleInput Inspector of the Sport Coupe prefab, with Auto Reverse expanded and all input actions assigned.

    `docs/img/components/vehicle-input-inspector.png`

## Options

**Target** (`target`)
:   The `VehicleController` to drive. Empty: the one in this GameObject, taken when the component is enabled. Changing it at runtime resets the [Auto Reverse](#auto-reverse) and [Brake Hold](#brake-hold) states.

**Auto Reverse** (`autoReverse`)
:   The brake pedal drives in reverse once the vehicle stops. Foldout with more settings: see [Auto Reverse](#auto-reverse).

**Brake Hold** (`brakeHold`)
:   Keeps the brake applied when it's released at low speed or the vehicle stops. See [Brake Hold](#brake-hold).

**Handbrake Overrides Throttle** (`handbrakeOverridesThrottle`)
:   The handbrake cuts the throttle in proportion to its input.

## Auto Reverse

With **Auto Reverse** on, the pedal of the driving direction is the throttle and the other one is the brake:

| Driving direction | Throttle pedal | Brake pedal |
|---|---|---|
| Forward | Drives forward | Brakes |
| Reverse | Brakes | Drives in reverse |

- The direction changes with the vehicle stopped (below 0.1 m/s) for **Delay**: the pedal pressed harder picks it.
- With both pedals and the handbrake released, the direction follows the motion of the vehicle above 1 m/s.
- While the Reverse action is held, the throttle pedal acts as the brake pedal.

With **Auto Reverse** off, the brake pedal only brakes, and the throttle drives in reverse while the Reverse action is held.

**Delay** (`autoReverseDelay`)
:   s, 0 – 1. Time the vehicle stays stopped before the pedals change the direction.

**Direct Throttle** (`autoReverseDirectThrottle`)
:   The throttle pedal while driving in reverse drives forward at once, instead of braking to a stop first.

**Latch Stop** (`autoReverseLatchStop`)
:   Braking to a stop keeps the vehicle stopped. The brake pedal must be released and pressed again, below 3 m/s, to drive in reverse. The throttle pedal restarts the latch.

## Brake Hold

With **Brake Hold** on:

- The highest brake applied below 3 m/s is kept when the brake pedal is released or the vehicle stops.
- The throttle releases it once its input is above 0.2.
- The vehicle stays still on slopes after stopping, without holding the brake pedal.

## Rates

Smoothing of each input toward the value of its action, in input units per second. Higher is faster. The input crosses its full range, 0 to 1, in 1 / rate seconds.

**Steer Move Rate** (`steer.moveRate`)
:   Steering away from center. Lower values smooth keyboard steering.

**Steer Center Rate** (`steer.centerRate`)
:   Steering back to center. Steering to the opposite side uses the sum of both rates.

**Throttle Press Rate** (`throttle.pressRate`)
:   Throttle increasing.

**Throttle Release Rate** (`throttle.releaseRate`)
:   Throttle decreasing.

**Brake Press Rate** (`brake.pressRate`)
:   Brake pedal increasing.

**Brake Release Rate** (`brake.releaseRate`)
:   Brake pedal decreasing.

**Handbrake Press Rate** (`handbrake.pressRate`)
:   Handbrake increasing.

**Handbrake Release Rate** (`handbrake.releaseRate`)
:   Handbrake decreasing.

## Input Actions

Each field is an `InputActionReference`. An empty field reads as zero and is never pressed.

**Steer Action** (`steerAction`)
:   -1 (left) – 1 (right).

**Throttle Action** (`throttleAction`)
:   0 – 1. Throttle pedal.

**Brake Action** (`brakeAction`)
:   0 – 1. Brake pedal. Drives in reverse with [Auto Reverse](#auto-reverse).

**Handbrake Action** (`handbrakeAction`)
:   0 – 1.

**Reverse Action** (`reverseAction`)
:   Button. Held, the throttle pedal drives in reverse. With [Auto Reverse](#auto-reverse), the throttle pedal acts as the brake pedal.

**Reset Action** (`resetAction`)
:   Button. Calls [`ResetVehicle()`](vehicle-controller.md#resetvehicle) and resets the [Auto Reverse](#auto-reverse) and [Brake Hold](#brake-hold) states.

**Repair Action** (`repairAction`)
:   Button. Starts a gradual repair of the vehicle with [`Repair()`](vehicle-damage.md#repair). Requires [VehicleDamage](vehicle-damage.md) in the vehicle.

**Nitro Action** (`nitroAction`)
:   Button. Fires the nitro while held, and at least one physics step per press, through [`nitroInput`](vehicle-nitro.md#nitroinput). Requires [VehicleNitro](vehicle-nitro.md) in the vehicle.

While any action field is empty, the Inspector shows the message "Some input actions are empty. Their controls do nothing." with an **Assign default actions** button. The button fills only the empty fields, with the actions of the `Vehicle` map in `Settings/EVP Input Actions.inputactions`.

The default bindings are listed in [Demo scenes and controls](../get-started/demo-scenes.md#vehicle).

## Guides

- [Player input options](../guides/input/player-input.md)
- [Bindings, gamepads and steering wheels](../guides/input/bindings.md)
- [Touch controls](../guides/input/touch-controls.md)
- [Several vehicles](../get-started/multiple-vehicles.md)

## API

### `AxisRates`

Serializable class with the smoothing rates of an input from -1 to 1. Type of `steer`.

`moveRate` { #axisrates-moverate }
:   `float`. Units per second. Rate away from center.

`centerRate` { #axisrates-centerrate }
:   `float`. Units per second. Rate toward center.

### `SliderRates`

Serializable class with the smoothing rates of an input from 0 to 1. Type of `throttle`, `brake` and `handbrake`.

`pressRate` { #sliderrates-pressrate }
:   `float`. Units per second. Rate while the input increases.

`releaseRate` { #sliderrates-releaserate }
:   `float`. Units per second. Rate while the input decreases.
