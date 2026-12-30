# Features

Try them in the [live demo](demo.md), and see what others built with them in [Shipped games](shipped-games.md).

![A sport coupe driving over an obstacle of the parking lot on its two left wheels, with the front wheels steered](../img/about/features-action.png)

## Handling

- Fun and realistic vehicles configured for gameplay.
- Handling set directly with [gameplay parameters](../guides/handling/tuning-basics.md): top speed, drive and brake forces, tire friction, anti-roll, aerodynamic drag and downforce.
- Balance parameters for drive, brakes, tire friction, aerodynamics and handling bias.
- [Driving aids](../guides/handling/brakes-aids.md#driving-aids): traction control, Brake Assist, Steering Limit and Steering Assist.
- Auto Reverse: the brake pedal drives in reverse when the vehicle is stopped.
- Brake Hold: the brake stays applied when it's released at low speed or the vehicle stops, until the throttle is pressed.
- Smoothing rates for each input: steering, throttle, brake and handbrake.
- [Custom gravity](../components/custom-gravity.md) per vehicle, in any direction and magnitude.
- [Moving platforms](../scripting/gravity-platforms.md#moving-platforms): speeds and tire slip are measured relative to the rigidbody the wheels rest on.

## Vehicles

- Drop a vehicle prefab in your scene and hit Play.
- [Rig your own 3D models](../guides/vehicles/create-vehicle.md) in minutes.
- Seven vehicle prefabs with very different specifications and handling: sport coupes, a drift coupe, pickups and a bus.
- [Demo scenes](../get-started/demo-scenes.md) in `The City`: multiple vehicles, a simple scene and a drift scene.

## Effects

- [Damage](../guides/effects/damage.md): meshes, colliders and other parts deformed on impacts, with deterioration of the handling. Repair from an input action or from scripts.
- Multiple [ground materials](../guides/effects/ground-materials.md), each with its own grip, drag, tire marks, smoke and dust.
- [Audio](../guides/effects/audio.md): engine with simulated gears, turbo, transmission, tire skid, off-road rumble, impacts, body scratches and wind.
- [Tire marks and tire smoke](../guides/effects/tire-marks-smoke.md).
- [Brake lights](../guides/effects/lights-steering-nitro.md#brake-lights), a [steering wheel](../guides/effects/lights-steering-nitro.md#steering-wheel) turning with the input, and [nitro](../guides/effects/lights-steering-nitro.md#nitro).

<div class="evp-shots" markdown>
![A sport coupe with the front dented and a front wheel out of place](../img/guides/damage-sport-coupe.png)
![A sport coupe in a handbrake turn, leaving tire marks and smoke on asphalt](../img/about/features-tire-marks.png)
![A sport coupe in a handbrake turn on sand, leaving trails and raising dust](../img/about/features-dust.png)
</div>

## Input and camera

- Input System package, with [default bindings](../get-started/demo-scenes.md#controls) for keyboard, mouse and gamepad. Each input is an action field that accepts any other action.
- [Camera modes](../guides/camera/camera-modes.md): Onboard, Chase, Orbit, Spectator and Free.
- [Look around and look back](../guides/camera/camera-modes.md#look-around-and-look-back) in the Onboard and Chase modes, with mouse and gamepad.
- [Per-vehicle camera setup](../components/vehicle-camera-setup.md): onboard view, rear view, focus point, chase distance and height.

<div class="evp-shots" markdown>
![Onboard mode: the view from the driver's seat of a sport coupe](../img/guides/camera-mode-onboard.png)
![Chase mode: the sport coupe seen from behind](../img/guides/camera-mode-chase.png)
![Orbit mode: the sport coupe seen from its right side](../img/guides/camera-mode-orbit.png)
![Spectator mode: the sport coupe seen from a point on the ground](../img/guides/camera-mode-spectator.png)
![Free mode: the sport coupe seen from above](../img/guides/camera-mode-free.png)
</div>

## Rendering

- Every shader and material works in the Built-In, Universal and HD render pipelines.
- Tire smoke and dust particles cast shadows in the Universal and HD render pipelines.

## Scripting and integration

- Full C# commented source code.
- A single [`VehicleController`](../components/vehicle-controller.md) component provides fully working vehicle physics. Additional features are optional [components](../components/index.md).
- Write your own components using the exposed properties and the [`onImpact`](../scripting/impacts-damage.md#impacts) delegate.
- [Built-in pause](../scripting/reset-pause.md#pause) for vehicles without setting `Time.timeScale` to zero, with single-step.
- Assembly definitions: the scripts compile into the `EVP` and `EVP.Editor` assemblies.
- No unnecessary runtime allocations.

## Editor and tools

- [In-Editor readme](../get-started/installation.md#install-evp) that reports the project settings that differ from the recommended ones, with a **Fix** button for each.
- [AI Skills](../get-started/ai-skills.md) for your coding agent: project setup, adding and creating vehicles, handling, scripting, cameras, effects and surfaces.
- [Telemetry overlay](../components/vehicle-telemetry.md): tire slip and forces, or ground materials, for each wheel.
