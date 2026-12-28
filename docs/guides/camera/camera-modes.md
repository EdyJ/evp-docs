# Camera modes

`VehicleCameraController`, in the `Camera Controller` prefab, follows its **Target** in one of five modes. **Mode** sets the starting mode; the keys switch it at runtime.

| Mode | Key | View | Controls |
|---|---|---|---|
| Onboard | <kbd>F1</kbd> | From the vehicle's onboard view | Look around, look back |
| Chase | <kbd>F2</kbd> | Behind the vehicle, aligned with its motion. Default | Look around, look back |
| Orbit | <kbd>F3</kbd> | Around the vehicle | Look, zoom (distance) |
| Spectator | <kbd>F4</kbd> | From a movable point, aiming at the vehicle | Move, zoom (field of view) |
| Free | <kbd>F5</kbd> | Free-flying | Look, move, zoom (field of view) |

<kbd>C</kbd> or gamepad Button North switches to the next mode. All bindings are in [Bindings, gamepads and steering wheels](../input/bindings.md).

The distances and heights that depend on the vehicle come from its `VehicleCameraSetup`, or from **Vehicle Defaults** when it has none: see [Per-vehicle views](vehicle-views.md). Each mode has its own group in the Inspector, with the settings below.

!!! example "Image: Camera modes"

    One capture per mode of the Sport Coupe in The City: Onboard, Chase, Orbit, Spectator and Free, labeled.

    `docs/img/guides/camera-modes.png`

## Onboard

The camera sits at the vehicle's **Onboard View** transform, or at the vehicle's own transform when there is none.

**Look Min Yaw**, **Look Max Yaw**
:   Degrees. Horizontal look-around range. Default −90 / 90.

**Look Min Pitch**, **Look Max Pitch**
:   Degrees. Vertical look-around range. Default −90 / 90.

**Look Horizontal Speed**, **Look Vertical Speed**
:   Degrees per unit of mouse look. Default 2.5.

**Look Damping**
:   Smoothing of the look-around. Higher follows the input faster. Default 6.

## Chase

The camera stays behind the vehicle, turning toward its direction of motion above 1 m/s. Its distance, height and how tightly it follows are per vehicle.

**Aim Height Ratio**
:   0 aims at the focus point; higher values aim above it, so the vehicle sits lower on screen. Default 0.5.

**Height Damping**
:   How fast the camera follows height changes. Default 4.25.

**Velocity Damping**
:   How fast the followed direction of motion changes. Default 8.

**Look Min Yaw**, **Look Max Yaw**
:   Degrees. Horizontal swing range of the look-around. Default −90 / 90.

**Look Min Elevation**, **Look Max Elevation**
:   0 – 89°. Angle of the camera above the horizontal plane through the focus point, within the look-around. Default 0 / 80.

**Look Horizontal Speed**, **Look Vertical Speed**
:   Degrees per unit of mouse look. Default 5 / 2.5.

## Orbit

The camera orbits the vehicle's focus point. It starts at the vehicle's chase distance and keeps the distance you zoom to until the target changes. The minimum distance and angle are per vehicle.

**Max Vertical Angle**
:   Degrees. Highest orbit angle. Default 70.

**Horizontal Speed**, **Vertical Speed**
:   Degrees per unit of look input. Default 5 / 2.5.

**Max Rotation Rate**
:   Degrees/s. Fastest rotation the look input can command. Default 270.

**Orbit Damping**
:   Smoothing of the rotation. Default 4.

**Max Distance**
:   m. Farthest orbit distance. Default 50.

**Distance Speed**, **Distance Damping**
:   Distance change per unit of zoom input, and its smoothing. Default 10 / 4.

## Spectator

The camera stays where it is, moved only by the Move action, and turns to aim at the vehicle.

**Damping**
:   How fast the camera turns to the vehicle. 0 keeps it centered. Default 8.

**Auto Fov**
:   The field of view keeps the size of the vehicle on screen. Zoom changes that size. Disabled by default.

**Target Radius Speed**
:   m per unit of zoom input, with **Auto Fov**. Default 5.

## Free

The camera flies freely with the Look and Move actions.

**Min Vertical Angle**, **Max Vertical Angle**
:   Degrees. Pitch limits. Default −60 / 60.

**Horizontal Speed**, **Vertical Speed**
:   Degrees per unit of look input. Default 4 / 2.

**Max Rotation Rate**
:   Degrees/s. Default 360.

**Damping**
:   Smoothing of the rotation. Default 4.

## Shared settings

**Zoom**, used by Spectator and Free. Both restore the field of view when you leave them.

**Min Fov**, **Max Fov**
:   Degrees. Field of view range. Default 10 / 60.

**Fov Speed**
:   Degrees per unit of zoom input. Default 20.

**Fov Damping**
:   Smoothing of the field of view. Default 4.

**Movement**, used by Spectator and Free.

**Speed**
:   m/s. Default 2.

**Damping**
:   Smoothing of the movement. Default 5.

**Use Unscaled Time**
:   The camera keeps moving smoothly in slow motion and while `Time.timeScale` is 0. Enabled by default.

**Invert Look Horizontal**, **Invert Look Vertical**
:   Invert the look axes in every mode.

## Look around and look back

In Onboard and Chase, the look inputs turn the view around its default direction:

- Mouse: the view stays turned, and returns to the default after **Mouse Return Delay** (s, default 1.5) without mouse input, at the rate of **Mouse Return Damping** (default 4). Both are in the **Look Around** group.
- Gamepad right stick: the view turns in proportion to the deflection, up to the limits, and returns when the stick is released.

While Look Back is held (<kbd>V</kbd>, right stick press):

- Chase shows the view from ahead of the vehicle.
- Onboard uses the vehicle's **Onboard Rear View**, or turns the onboard view 180° when **Turn Onboard View** is enabled. With neither, Look Back does nothing in Onboard. See [Per-vehicle views](vehicle-views.md).

The look-around applies on top of the rear view.

## Camera collisions

Chase and Orbit move the camera closer to the vehicle when something is in the way.

**Collision Mask**
:   Layers the camera collides with. Default Everything. Nothing disables the camera collisions.

**Collision Damping**
:   How fast the camera returns to its position after a collision. It moves closer immediately. Default 4.

- The colliders of the target vehicle, triggers and the Ignore Raycast layer never block the camera.
- Remove from **Collision Mask** the layers that shouldn't push the camera in: thin props, foliage, other vehicles.
- Camera collisions need a `VehicleController` in the target.

## See also

- [Per-vehicle views](vehicle-views.md)
- [VehicleCameraController](../../components/vehicle-camera-controller.md)
- [Control the camera from code](../../scripting/camera-from-code.md)
