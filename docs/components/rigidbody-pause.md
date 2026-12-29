# RigidbodyPause

Pauses a rigidbody without changing `Time.timeScale`: it freezes in place and resumes with the velocity it had. Goes on the GameObject with the `Rigidbody`. The shipped vehicle prefabs have it, so the pause action pauses all of them at once.

- Pausing: stores the linear and angular velocity and makes the `Rigidbody` kinematic. With a `VehicleController` on the same GameObject, disables it and every `WheelCollider` below it.
- Resuming: makes the `Rigidbody` non-kinematic, enables the wheel colliders and the `VehicleController`, and restores the stored velocities.
- Both take effect in the next physics step.

!!! example "Image: RigidbodyPause Inspector"

    The RigidbodyPause Inspector of a shipped vehicle.

    `docs/img/components/rigidbody-pause-inspector.png`

**Pause** (`pause`)
:   Paused state. Set it in the Inspector or from a script; **Pause Action** toggles it.

## Input Actions

The field is an `InputActionReference`. The action is enabled when the component is enabled. An empty action does nothing.

**Pause Action** (`pauseAction`)
:   Button. Toggles **Pause**.

While the action field is empty, the Inspector shows an Info message with an **Assign default actions** button. The button fills the field with `Tools/Pause` of `Assets/EVP6/Settings/EVP Input Actions.inputactions`.

The default bindings are listed in [Demo scenes and controls](../get-started/demo-scenes.md#tools).

## Guides

- [Reset, respawn and pause](../scripting/reset-pause.md)

## API

`RigidbodyPause` has no public members other than its Inspector fields.
