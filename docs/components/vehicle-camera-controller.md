# VehicleCameraController

Moves a camera rig around a target in one of five modes: Onboard, Chase, Orbit, Spectator and Free. Goes on the rig, a scene GameObject; the `Camera Controller` prefab in `Assets/EVP6/Prefabs` is a ready rig.

- The controller moves its own GameObject in `LateUpdate`. The `Camera` is on that GameObject or a child: the controller uses the first one it finds when it's enabled.
- Without a `Camera`, the field-of-view zoom of Spectator and Free does nothing, and the camera collisions use a raycast instead of a sphere cast.
- The framing of each target comes from its [VehicleCameraSetup](vehicle-camera-setup.md). A target without one uses **Vehicle Defaults**.
- The camera aims at and orbits around the focus position: the **Focus Point** of the `VehicleCameraSetup`, otherwise the center of mass of the target's rigidbody, otherwise the target position.

!!! note "Camera in a child GameObject"

    The controller moves the rig, never the `Camera` transform. With the `Camera` in a child, as in the prefab, virtual reality (VR) head tracking moves the camera inside the rig without fighting the controller.

!!! example "Image: VehicleCameraController Inspector"

    The VehicleCameraController Inspector of the `Camera Controller` prefab, with Chase and Input Actions expanded.

    `docs/img/components/vehicle-camera-controller-inspector.png`

**Mode** (`mode`)
:   Active camera mode. See [`Mode`](#mode). A change takes effect in the controller's next `LateUpdate`, in the same frame when set from `Update`: the previous mode is left, and the new one starts from a reset.

**Target** (`target`) { #target }
:   Transform the camera follows. Any transform works; with a `VehicleController` the Chase and Orbit cameras collide with the scenery. A change resets the active mode for the new target. Empty: Onboard, Chase and Orbit don't move the camera, and Spectator doesn't aim it.

**Use Unscaled Time** (`useUnscaledTime`)
:   Moves the camera with the unscaled delta time, so it keeps moving smoothly in slow motion and with `Time.timeScale` at 0.

**Collision Mask** (`collisionMask`)
:   Layers the camera collides with in Chase and Orbit. Nothing disables the camera collisions. Triggers, the Ignore Raycast layer and the target vehicle's own colliders never block the camera. Requires a target with `VehicleController`.

**Collision Damping** (`collisionDamping`)
:   How fast the camera returns to its position after a collision. It moves closer immediately.

**Invert Look Horizontal**, **Invert Look Vertical** (`invertLookHorizontal`, `invertLookVertical`)
:   Inverts that axis of the Look, Look Rate and Look Direction actions in all modes.

## Vehicle Defaults

Framing for the targets without a `VehicleCameraSetup` (`vehicleDefaults`): chase distance, height and damping, orbit limits and **Turn Onboard View**. The fields are the [Settings](vehicle-camera-setup.md#settings) of `VehicleCameraSetup`.

## Onboard

First-person view from the **Onboard View** of the target's `VehicleCameraSetup`, or from the target itself. For the view while Look Back is held, see [Look back in Onboard](../guides/camera/vehicle-views.md#look-back-in-onboard).

**Look Min Yaw**, **Look Max Yaw** (`onboard.lookMinYaw`, `onboard.lookMaxYaw`)
:   Degrees. Look-around range to the left and right of the view.

**Look Min Pitch**, **Look Max Pitch** (`onboard.lookMinPitch`, `onboard.lookMaxPitch`)
:   Degrees. Look-around range below and above the view.

**Look Horizontal Speed**, **Look Vertical Speed** (`onboard.lookHorizontalSpeed`, `onboard.lookVerticalSpeed`)
:   Degrees of look-around per unit of Look input.

**Look Damping** (`onboard.lookDamping`)
:   How fast the view follows the look-around.

## Chase

Behind the vehicle, aligned with its horizontal velocity. Below 1 m/s the camera keeps its last heading. While Look Back is held, the camera moves ahead of the vehicle and looks back. The look-around swings the camera around the focus position: looking up lowers the camera. Distance, height and damping come from the target's [Settings](vehicle-camera-setup.md#settings); the look-around also follows at their **Chase Damping**.

**Aim Height Ratio** (`chase.aimHeightRatio`)
:   Height of the aim point above the focus position, as a ratio of **Chase Height**. 0 aims at the focus position; higher values aim above it, so the vehicle sits lower on screen.

**Height Damping** (`chase.heightDamping`)
:   How fast the camera follows the height changes of the focus position.

**Velocity Damping** (`chase.velocityDamping`)
:   How fast the heading follows the changes of the vehicle's direction of travel.

**Look Min Yaw**, **Look Max Yaw** (`chase.lookMinYaw`, `chase.lookMaxYaw`)
:   Degrees. Look-around range to the left and right.

**Look Min Elevation**, **Look Max Elevation** (`chase.lookMinElevation`, `chase.lookMaxElevation`)
:   Degrees, 0 – 89. Range of the camera angle above the horizontal plane through the focus position, as the look-around moves it.

**Look Horizontal Speed**, **Look Vertical Speed** (`chase.lookHorizontalSpeed`, `chase.lookVerticalSpeed`)
:   Degrees of look-around per unit of Look input.

## Orbit

Around the focus position: the look inputs rotate the camera and Zoom changes the distance. The distance starts at **Chase Distance** and is kept until the target changes. The minimum distance and angle are **Orbit Min Distance** and **Orbit Min Angle** of the target's Settings.

**Max Vertical Angle** (`orbit.maxVerticalAngle`)
:   Degrees. Highest angle above the horizontal plane through the focus position.

**Horizontal Speed**, **Vertical Speed** (`orbit.horizontalSpeed`, `orbit.verticalSpeed`)
:   Degrees per unit of look input.

**Max Rotation Rate** (`orbit.maxRotationRate`)
:   Degrees/s. Maximum rotation rate the look input can command. The limit applies to the magnitude, so the direction of the input is kept.

**Orbit Damping** (`orbit.orbitDamping`)
:   How fast the camera follows the rotation.

**Max Distance** (`orbit.maxDistance`)
:   m. Largest distance to the focus position.

**Distance Speed** (`orbit.distanceSpeed`)
:   m per unit of Zoom input.

**Distance Damping** (`orbit.distanceDamping`)
:   How fast the camera follows the distance.

## Spectator

From a position moved with the Move action, aiming at the focus position. It starts where the camera was. Zoom changes the field of view, which is restored when the mode is left.

**Damping** (`spectator.damping`)
:   How fast the camera rotates to the vehicle. 0 keeps it centered.

**Auto Fov** (`spectator.autoFov`)
:   The field of view keeps the size of the vehicle on screen, starting from the size of its renderers. The Zoom input changes that size. Off: Zoom changes the field of view at **Fov Speed** of [Zoom](#zoom).

**Target Radius Speed** (`spectator.targetRadiusSpeed`)
:   m per unit of Zoom input. With **Auto Fov**: how fast Zoom changes the size kept on screen.

## Free

From a position moved with the Move action, rotated with the look inputs. It starts where the camera was, and doesn't use the target. Zoom changes the field of view, which is restored when the mode is left.

**Min Vertical Angle**, **Max Vertical Angle** (`free.minVerticalAngle`, `free.maxVerticalAngle`)
:   Degrees. Pitch limits below and above the horizon.

**Horizontal Speed**, **Vertical Speed** (`free.horizontalSpeed`, `free.verticalSpeed`)
:   Degrees per unit of look input.

**Max Rotation Rate** (`free.maxRotationRate`)
:   Degrees/s. Maximum rotation rate the look input can command. The limit applies to the magnitude, so the direction of the input is kept.

**Damping** (`free.damping`)
:   How fast the camera follows the rotation.

## Zoom

Field of view in Spectator and Free.

**Min Fov**, **Max Fov** (`zoom.minFov`, `zoom.maxFov`)
:   Degrees. Field of view range.

**Fov Speed** (`zoom.fovSpeed`)
:   Degrees per unit of Zoom input.

**Fov Damping** (`zoom.fovDamping`)
:   How fast the field of view follows the zoom.

## Movement

Camera movement with the Move action in Spectator and Free: forward along the horizontal, sideways, and along the camera's up direction.

**Speed** (`movement.speed`)
:   m/s. Movement speed at full input.

**Damping** (`movement.damping`)
:   How fast the camera follows the moved position.

## Look Around

Return of the look-around in Onboard and Chase.

**Mouse Return Delay** (`lookAround.mouseReturnDelay`)
:   s. Time without Look input before the view returns to the default one. Applies to the Look action only: Look Direction holds its offset while deflected.

**Mouse Return Damping** (`lookAround.mouseReturnDamping`)
:   How fast the view returns to the default one.

## Input Actions

Each field is an `InputActionReference`. The actions are enabled when the component is enabled. An empty action does nothing.

**Next Mode Action** (`nextModeAction`)
:   Button. Switches to the next mode, in the order of [`Mode`](#mode). On a frame where it fires, the mode actions below are ignored.

**Onboard Mode Action**, **Chase Mode Action**, **Orbit Mode Action**, **Spectator Mode Action**, **Free Mode Action** (`onboardModeAction`, `chaseModeAction`, `orbitModeAction`, `spectatorModeAction`, `freeModeAction`)
:   Button. Selects that mode.

**Look Action** (`lookAction`)
:   Vector2, displacement in the frame. Rotates the camera in Orbit and Free, and looks around in Onboard and Chase until **Mouse Return Delay**.

**Look Rate Action** (`lookRateAction`)
:   Vector2, rate. Rotates the camera in Orbit and Free.

**Look Direction Action** (`lookDirectionAction`)
:   Vector2, deflection from −1 to 1 per axis. In Onboard and Chase, holds the look-around toward its limit in proportion to the deflection.

**Zoom Action** (`zoomAction`)
:   Axis. Distance in Orbit, field of view in Spectator and Free.

**Move Action** (`moveAction`)
:   Vector3. Moves the camera in Spectator and Free.

**Look Back Action** (`lookBackAction`)
:   Button, held. Rear view in Onboard, camera ahead of the vehicle in Chase.

While any action field is empty, the Inspector shows an Info message with an **Assign default actions** button. The button fills only the empty fields, with the actions of the `Camera` map in `Assets/EVP6/Settings/EVP Input Actions.inputactions`.

The default bindings are listed in [Demo scenes and controls](../get-started/demo-scenes.md#camera).

## Guides

- [Camera modes](../guides/camera/camera-modes.md)
- [Per-vehicle views](../guides/camera/vehicle-views.md)
- [Bindings, gamepads and steering wheels](../guides/input/bindings.md)
- [Control the camera from code](../scripting/camera-from-code.md)

## API

`NextCameraMode()` { #nextcameramode }
:   `void NextCameraMode()`. Sets **Mode** to the next mode, from Free back to Onboard. Takes effect in the controller's next `LateUpdate`, in the same frame when called from `Update`. Does nothing while the component is disabled.

`ResetCamera()` { #resetcamera }
:   `void ResetCamera()`. Resets the active mode for the current target. Does nothing while the component is disabled.

    - Onboard: clears the look-around.
    - Chase: clears the look-around and the collision state, and swings the camera back behind the vehicle's heading.
    - Orbit and Spectator: keep their distance and size while the target doesn't change.
    - Free: no effect.

`lookInput` { #lookinput }
:   `Vector2`, read-only. Current value of the Look action, before **Invert Look Horizontal** and **Invert Look Vertical**. Zero when the action is empty; so are the other input properties.

`lookRateInput` { #lookrateinput }
:   `Vector2`, read-only. Current value of the Look Rate action, before **Invert Look Horizontal** and **Invert Look Vertical**.

`lookDirectionInput` { #lookdirectioninput }
:   `Vector2`, read-only. Current value of the Look Direction action, before **Invert Look Horizontal** and **Invert Look Vertical**.

`zoomInput` { #zoominput }
:   `float`, read-only. Current value of the Zoom action.

`moveInput` { #moveinput }
:   `Vector3`, read-only. Current value of the Move action.

`Mode` { #mode }
:   Enum. Values of **Mode**, in the order **Next Mode Action** and [`NextCameraMode()`](#nextcameramode) follow:

    - `Onboard`: first-person view from the vehicle. See [Onboard](#onboard).
    - `Chase`: behind the vehicle. See [Chase](#chase).
    - `Orbit`: around the vehicle. See [Orbit](#orbit).
    - `Spectator`: from a movable position, aiming at the vehicle. See [Spectator](#spectator).
    - `Free`: free-flying camera. See [Free](#free).

### `Zoom` { #zoom-type }

Serializable class of [Zoom](#zoom), the type of `zoom`: `minFov`, `maxFov`, `fovSpeed`, `fovDamping`.

### `Movement` { #movement-type }

Serializable class of [Movement](#movement), the type of `movement`: `speed`, `damping`.

### `LookAround`

Serializable class of [Look Around](#look-around), the type of `lookAround`: `mouseReturnDelay`, `mouseReturnDamping`.
