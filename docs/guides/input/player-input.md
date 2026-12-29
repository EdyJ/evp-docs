# Player input options

`VehicleInput` on the vehicle root reads the `Vehicle` actions, smooths each input and writes the inputs of the `VehicleController`. Its options decide how the pedals turn into throttle, brake and reverse. The options are the fields at the top of [VehicleInput](../../components/vehicle-input.md) and its [Auto Reverse](../../components/vehicle-input.md#auto-reverse) foldout.

!!! example "Image: VehicleInput Inspector"

    The VehicleInput Inspector of the Sport Coupe, with Auto Reverse expanded and the smoothing rates and action fields visible.

    `docs/img/guides/vehicle-input-inspector.png`

**Target** is the vehicle to control. Empty uses the `VehicleController` in the same GameObject.

## Auto Reverse

The package vehicles have **Auto Reverse** enabled. The vehicle keeps a driving direction:

- Forward: **Throttle** drives, **Brake** brakes.
- Reverse: **Brake** drives in reverse, **Throttle** brakes.
- The direction changes once the vehicle has been stopped for **Delay**: the pedal pressed harder picks it.
- While the pedals and the handbrake are released and the vehicle rolls faster than 1 m/s, the direction follows the motion.
- Holding the **Reverse** action makes **Throttle** act as **Brake**.

For **Throttle** to drive forward at once while reversing, without braking to a stop first, enable **Direct Throttle**.

With **Auto Reverse** disabled, **Brake** only brakes, and **Throttle** drives in reverse while the **Reverse** action is held (<kbd>Ctrl</kbd>, gamepad Button East).

## Stop fully before reversing

Choose one:

- Enable **Latch Stop** under **Auto Reverse**: brake to a stop, release **Brake**, press it again to reverse.
- Or disable **Auto Reverse**: reverse needs the **Reverse** action held with **Throttle**.

Raising **Delay** also lengthens the stop before **Brake** reverses, up to 1 s.

## Brake Hold

The package vehicles have **Brake Hold** enabled. Below 3 m/s, the highest brake applied is kept when **Brake** is released or the vehicle stops, so it doesn't roll on slopes. Pressing a pedal to drive away releases it.

To let the vehicle roll as soon as **Brake** is released:

1. Select the vehicle and find its `VehicleInput`.
2. Disable **Brake Hold**.

## Handbrake Overrides Throttle

**Handbrake Overrides Throttle** cuts the throttle in proportion to the handbrake input. The package vehicles have it disabled.

## Smoothing rates

Each input moves toward the action value at its own rate: see [rates](../../components/vehicle-input.md#rates). The rates apply to keyboard and gamepad alike, and change the steering of the vehicle, not only its steering wheel.

The package vehicles use **Steer Move Rate** 2, **Steer Center Rate** 3.5, press rates of 3, and release rates of 1000, which release the pedals at once.

- Steering returns to center too fast: lower **Steer Center Rate**.
- Keyboard steering is twitchy: lower **Steer Move Rate**. **Steering Limit** in the [VehicleController](../../components/vehicle-controller.md#driving-aids) also limits the steering angle with speed.

## Empty action fields

An empty action field logs no error: its control just does nothing. This happens in EVP components added to your own prefabs and scenes. Instances and variants of the package prefabs have their actions assigned.

While any action field is empty, the Inspector shows an Info message below the action fields, with an **Assign default actions** button. The button fills only the empty fields, with the actions of `EVP Input Actions`, and keeps the ones you assigned. It works with several components selected, and is undoable.

!!! example "Image: Empty actions Info message"

    The bottom of the VehicleInput Inspector with two empty action fields, the Info message "Some input actions are empty. Their controls do nothing." and the Assign default actions button.

    `docs/img/guides/empty-actions-info.png`

Every component with action fields shows it: `VehicleInput`, `VehicleCameraController`, `VehicleManager`, `VehicleTelemetry`, `RigidbodyPause` and `RigidbodyImpulse`.

To change which keys or buttons drive the actions, see [Edit the bindings](bindings.md#edit-the-bindings).

## See also

- [VehicleInput](../../components/vehicle-input.md)
- [Drive a vehicle from code](../../scripting/drive-from-code.md)
- [Touch controls](touch-controls.md)
