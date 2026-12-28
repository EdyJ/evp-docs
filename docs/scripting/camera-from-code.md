# Control the camera from code

Change what the camera follows and how, from your scripts. Scripts drive [VehicleCameraController](../components/vehicle-camera-controller.md) through its **Mode** and **Target**, two methods and its input properties.

Get the controller with a reference in your script, or find it in the scene:

```cs
VehicleCameraController cameraController = FindAnyObjectByType<VehicleCameraController>();
```

## Follow another target

Set `target` to the Transform to follow. The active mode resets for the new target.

```cs
cameraController.target = vehicle.transform;
```

Any Transform works. With a `VehicleController`, the camera also collides with the scenery. See **Target** in [VehicleCameraController](../components/vehicle-camera-controller.md).

To switch the player among several vehicles, [VehicleManager](../components/vehicle-manager.md) retargets the camera with the selection: call [`SelectVehicle()`](../components/vehicle-manager.md#selectvehicle) instead.

## Change the mode

Set `mode` to a value of [`Mode`](../components/vehicle-camera-controller.md#mode), or step through the modes with [`NextCameraMode()`](../components/vehicle-camera-controller.md#nextcameramode), as the Next Mode action does:

```cs
cameraController.mode = VehicleCameraController.Mode.Onboard;
cameraController.NextCameraMode();
```

The new mode starts from a reset.

## Reset the view

[`ResetCamera()`](../components/vehicle-camera-controller.md#resetcamera) resets the active mode for the current target:

```cs
cameraController.ResetCamera();
```

- Onboard: clears the look-around.
- Chase: clears the look-around and the collision state, and swings the camera back behind the vehicle's heading.
- Orbit and Spectator keep their state while the target stays the same. Free has no reset.

Call it after [respawning](reset-pause.md#respawn) a vehicle, so the Chase camera starts behind it.

## Read the camera input

The input properties return the current values of the camera actions: [`lookInput`](../components/vehicle-camera-controller.md#lookinput), [`lookRateInput`](../components/vehicle-camera-controller.md#lookrateinput), [`lookDirectionInput`](../components/vehicle-camera-controller.md#lookdirectioninput), [`zoomInput`](../components/vehicle-camera-controller.md#zoominput) and [`moveInput`](../components/vehicle-camera-controller.md#moveinput). For example, hide a UI hint while the player looks around:

```cs
bool lookingAround = cameraController.lookDirectionInput != Vector2.zero;
```

## See also

- [Camera modes](../guides/camera/camera-modes.md)
- [VehicleCameraController](../components/vehicle-camera-controller.md)
