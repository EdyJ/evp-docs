# Player input options

`VehicleInput` on the vehicle root reads the `Vehicle` actions, smooths each input and writes the inputs of the `VehicleController`. Its options decide how the pedals turn into throttle, brake and reverse.

!!! example "Image: VehicleInput Inspector"

    The VehicleInput Inspector of the Sport Coupe, with Auto Reverse expanded and the smoothing rates and action fields visible.

    `docs/img/guides/vehicle-input-inspector.png`

**Target** is the vehicle to control. Empty uses the `VehicleController` in the same GameObject.

## Auto Reverse

With **Auto Reverse** enabled (default), the vehicle keeps a driving direction:

- Forward: **Throttle** drives, **Brake** brakes.
- Reverse: **Brake** drives in reverse, **Throttle** brakes.
- The direction changes once the vehicle has been stopped for **Delay**: the pedal pressed harder picks it.
- While the pedals and the handbrake are released and the vehicle rolls faster than 1 m/s, the direction follows the motion.
- Holding the **Reverse** action makes **Throttle** act as **Brake**.

**Delay**
:   0 – 1 s. Time the vehicle stays stopped before the pedals change the direction. Default 0.2.

**Direct Throttle**
:   **Throttle** while driving in reverse drives forward at once, instead of braking to a stop first.

**Latch Stop**
:   Braking to a stop keeps the vehicle stopped. **Brake** must be released and pressed again to drive in reverse. Works below 3 m/s; a partial release is enough.

With **Auto Reverse** disabled, **Brake** only brakes, and **Throttle** drives in reverse while the **Reverse** action is held (<kbd>Ctrl</kbd>, gamepad Button East).

## Stop fully before reversing

Choose one:

1. Enable **Latch Stop** under **Auto Reverse**: brake to a stop, release **Brake**, press it again to reverse.
2. Or disable **Auto Reverse**: reverse needs the **Reverse** action held with **Throttle**.

Raising **Delay** also lengthens the stop before **Brake** reverses, up to 1 s.

## Brake Hold

**Brake Hold** is enabled by default. Below 3 m/s, the highest brake applied is kept when **Brake** is released or the vehicle stops, so it doesn't roll on slopes. Pressing a pedal to drive away releases it.

To let the vehicle roll as soon as **Brake** is released:

1. Select the vehicle and find its `VehicleInput`.
2. Disable **Brake Hold**.

## Handbrake Overrides Throttle

**Handbrake Overrides Throttle** cuts the throttle in proportion to the handbrake input. Disabled by default.

## Smoothing rates

Each input moves toward the action value at its own rate, in input units per second. A rate of 2 takes 0.5 s to go from 0 to 1. The rates apply to keyboard and gamepad alike, and change the steering of the vehicle, not only its steering wheel.

**Steer Move Rate**
:   Steering away from center. Default 2.

**Steer Center Rate**
:   Steering back to center. Default 3.5. When the steering crosses to the other side, the sum of both rates applies.

**Throttle Press Rate**, **Brake Press Rate**, **Handbrake Press Rate**
:   Pedal increasing. Default 3.

**Throttle Release Rate**, **Brake Release Rate**, **Handbrake Release Rate**
:   Pedal decreasing. Default 1000: released at once.

- Steering returns to center too fast: lower **Steer Center Rate**.
- Keyboard steering is twitchy: lower **Steer Move Rate**. **Steering Limit** in the [VehicleController](../../components/vehicle-controller.md#driving-aids) also limits the steering angle with speed.

## Empty action fields

An empty action field logs no error: its control just does nothing. This happens in EVP components added to your own prefabs and scenes. Instances and variants of the package prefabs have their actions assigned.

While any action field is empty, the Inspector shows an Info message below the action fields, with an **Assign default actions** button. The button fills only the empty fields, with the actions of `EVP Input Actions`, and keeps the ones you assigned. It works with several components selected, and is undoable.

!!! example "Image: Empty actions Info message"

    The bottom of the VehicleInput Inspector with two empty action fields, the Info message "Some input actions are empty. Their controls do nothing." and the Assign default actions button.

    `docs/img/guides/empty-actions-info.png`

Every component with action fields shows it: `VehicleInput`, `VehicleCameraController`, `VehicleManager`, `VehicleTelemetry`, `RigidbodyPause` and `RigidbodyImpulse`.

To change which keys or buttons drive the actions, see [Bindings, gamepads and steering wheels](bindings.md).

## See also

- [VehicleInput](../../components/vehicle-input.md)
- [Drive a vehicle from code](../../scripting/drive-from-code.md)
- [Touch controls](touch-controls.md)
