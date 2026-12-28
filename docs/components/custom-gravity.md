# CustomGravity

Gives one vehicle its own gravity, replacing the global `Physics.gravity`. Goes on the vehicle root or a child of it: it uses the `Rigidbody` and the `VehicleController` of its GameObject or its parents.

- When enabled, it turns off **Use Gravity** of the `Rigidbody`, applies its gravity every physics step, and passes it to the `VehicleController` through [`useCustomGravity`](vehicle-controller.md#usecustomgravity) and [`customGravity`](vehicle-controller.md#customgravity).
- When disabled, it turns **Use Gravity** back on, and the vehicle uses `Physics.gravity` again.

!!! example "Image: CustomGravity Inspector"

    The CustomGravity Inspector with its default values.

    `docs/img/components/custom-gravity-inspector.png`

**Gravity Accel** (`gravityAccel`)
:   m/s². Gravity acceleration.

**Gravity Dir** (`gravityDir`)
:   Direction of the gravity, in world space. Ignored with **Local Down Direction**.

**Local Down Direction** (`localDownDirection`)
:   The gravity points along the down direction (−Y) of this GameObject's transform, following its rotation.

## Guides

- [Custom gravity and moving platforms](../scripting/gravity-platforms.md)

## API

`CustomGravity` has no public members other than its Inspector fields.
