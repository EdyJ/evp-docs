# Custom gravity and moving platforms

Drive on walls, loops and planets with a gravity of your own, and on ground that moves: ships, trains, elevators.

## Gravity in any direction

`VehicleController` takes its vertical from the gravity: [`Physics.gravity`](https://docs.unity3d.com/ScriptReference/Physics-gravity.html) by default, in any direction.

## Gravity per vehicle

[CustomGravity](../components/custom-gravity.md) gives a vehicle its own gravity, in a fixed direction or along the vehicle's down direction. It turns off the `Rigidbody` gravity, applies its own on every physics step, and passes it to the controller.

Without `CustomGravity`, a script does the same:

1. Turn off **Use Gravity** of the `Rigidbody`.
2. Set [`useCustomGravity`](../components/vehicle-controller.md#usecustomgravity) to `true`.
3. On every physics step, set [`customGravity`](../components/vehicle-controller.md#customgravity) and apply the same acceleration to the `Rigidbody`. The controller uses it, but doesn't apply it.

```cs
Vector3 gravity = -9.81f * planetUp;
vehicle.customGravity = gravity;
vehicle.cachedRigidbody.AddForce(gravity, ForceMode.Acceleration);
```

[`ResetVehicle()`](../components/vehicle-controller.md#resetvehicle) lifts the vehicle against the gravity, but puts it upright relative to the world vertical. Under a gravity in another direction, place and rotate the vehicle from your script instead: see [Respawn](reset-pause.md#respawn).

## Moving platforms

The vehicle drives on a moving `Rigidbody` as on the ground:

- Each tire grips relative to the velocity of the surface under it.
- [`speed`](../components/vehicle-controller.md#speed) and [`absoluteSpeed`](../components/vehicle-controller.md#absolutespeed) are relative to the `Rigidbody` that more than half of the wheels touch. A vehicle at rest on a moving platform has a speed of 0.
- That reference changes when more than half of the wheels touch another surface, and it's kept while the vehicle is in the air.
- The platform must be a `Rigidbody`. A collider without one is static ground, even if a script moves it.
- The tires push back on a non-kinematic platform: the forces are scaled down by the ratio of masses when the platform is lighter than the vehicle.
- The velocity of the vehicle's `Rigidbody` is in world space, not relative to the platform.

## See also

- [CustomGravity](../components/custom-gravity.md)
- [Read the vehicle state](read-state.md)
