# Camera modes

`VehicleCameraController`, in the `Camera Controller` prefab, follows its [Target](../../components/vehicle-camera-controller.md#target) in one of five modes. The prefab starts in Chase, its **Mode**. The keys switch it at runtime.

<div class="evp-shots" markdown>
![Onboard mode: the view from the driver's seat of the Sport Coupe](../../img/guides/camera-mode-onboard.png)
![Chase mode: the Sport Coupe seen from behind](../../img/guides/camera-mode-chase.png)
![Orbit mode: the Sport Coupe seen from its right side](../../img/guides/camera-mode-orbit.png)
![Spectator mode: the Sport Coupe seen from a point on the ground](../../img/guides/camera-mode-spectator.png)
![Free mode: the Sport Coupe seen from above](../../img/guides/camera-mode-free.png)
</div>

| Mode | Key | View | Controls |
|---|---|---|---|
| Onboard | <kbd>F1</kbd> | From the vehicle's onboard view | Look around, look back |
| Chase | <kbd>F2</kbd> | Behind the vehicle, aligned with its motion | Look around, look back |
| Orbit | <kbd>F3</kbd> | Around the vehicle | Look, zoom (distance) |
| Spectator | <kbd>F4</kbd> | From a movable point, aiming at the vehicle | Move, zoom (field of view) |
| Free | <kbd>F5</kbd> | Free-flying | Look, move, zoom (field of view) |

<kbd>C</kbd> or gamepad Button North switches to the next mode. All bindings are in [Demo scenes and controls](../../get-started/demo-scenes.md#controls).

The distances and heights that depend on the vehicle come from its `VehicleCameraSetup`, or from **Vehicle Defaults** when it has none: see [Chase and Orbit framing](vehicle-views.md#chase-and-orbit-framing). Each mode has its own group in the Inspector.

## Onboard

The camera sits at the vehicle's **Onboard View** transform, or at the vehicle's own transform when there is none. The look-around range, speed and damping are in [Onboard](../../components/vehicle-camera-controller.md#onboard).

## Chase

The camera stays behind the vehicle, turning toward its direction of motion above 1 m/s. Its distance, height and how tightly it follows are per vehicle. The aim height, the damping of height and heading, and the look-around are in [Chase](../../components/vehicle-camera-controller.md#chase).

- Vehicle lower on screen: raise **Aim Height Ratio**.

## Orbit

The camera orbits the vehicle's focus point. It starts at the vehicle's chase distance and keeps the distance you zoom to until the target changes. The minimum distance and angle are per vehicle. The angle, rotation and distance limits are in [Orbit](../../components/vehicle-camera-controller.md#orbit).

## Spectator

The camera stays where it is, moved only by the Move action, and turns to aim at the vehicle. Settings: [Spectator](../../components/vehicle-camera-controller.md#spectator).

- Vehicle always centered: set **Damping** to 0.
- Vehicle at a steady size on screen: enable **Auto Fov**.

## Free

The camera flies freely with the Look and Move actions. Settings: [Free](../../components/vehicle-camera-controller.md#free).

## Shared settings

- [Zoom](../../components/vehicle-camera-controller.md#zoom) and [Movement](../../components/vehicle-camera-controller.md#movement) apply to Spectator and Free. Both modes restore the field of view when you leave them.
- The prefab has **Use Unscaled Time** enabled. Keep it enabled for a smooth camera in slow motion and with `Time.timeScale` at 0.
- To invert the look axes in every mode, enable **Invert Look Horizontal** or **Invert Look Vertical**.

These are fields at the top of [VehicleCameraController](../../components/vehicle-camera-controller.md), outside the groups.

## Look around and look back

In Onboard and Chase, the look inputs turn the view around its default direction:

- Mouse: the view stays turned, and returns to the default after a while without mouse input. **Mouse Return Delay** and **Mouse Return Damping** set when and how fast: see [Look Around](../../components/vehicle-camera-controller.md#look-around).
- Gamepad right stick: the view turns in proportion to the deflection, up to the limits, and returns when the stick is released.

While Look Back is held (<kbd>V</kbd>, right stick press):

- Chase shows the view from ahead of the vehicle.
- Onboard shows the rear view the vehicle sets up: see [Look back in Onboard](vehicle-views.md#look-back-in-onboard).

The look-around applies on top of the rear view.

## Camera collisions

Chase and Orbit move the camera closer to the vehicle when something is in the way. **Collision Mask** and **Collision Damping** are among the fields at the top of [VehicleCameraController](../../components/vehicle-camera-controller.md).

- Remove from **Collision Mask** the layers that shouldn't push the camera in: thin props, foliage, other vehicles. Setting **Collision Mask** to Nothing disables the camera collisions.
- The colliders of the target vehicle, triggers and the Ignore Raycast layer never block the camera.
- Camera collisions need a `VehicleController` in the target.

## See also

- [Per-vehicle views](vehicle-views.md)
- [VehicleCameraController](../../components/vehicle-camera-controller.md)
- [Control the camera from code](../../scripting/camera-from-code.md)
