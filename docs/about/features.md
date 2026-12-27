# Features

## Handling

- Fun and realistic vehicles configured for gameplay.
- Handling set directly with gameplay parameters: top speed, drive and brake forces, tire friction, anti-roll, aerodynamic drag and downforce.
- Balance parameters for drive, brakes, tire friction, aerodynamics and handling bias.
- Driving aids: traction control, Brake Assist, Steering Limit and Steering Assist.
- Auto Reverse: the brake pedal drives in reverse when the vehicle is stopped.
- Brake Hold: the brake stays applied when it's released at low speed or the vehicle stops, until the throttle is pressed.
- Smoothing rates for each input: steering, throttle, brake and handbrake.
- Custom gravity per vehicle, in any direction and magnitude.
- Moving platforms: speeds and tire slip are measured relative to the rigidbody the wheels rest on.

## Vehicles

- Drop a vehicle prefab in your scene and hit Play.
- Rig your own 3D models in minutes.
- Seven vehicle prefabs with very different specifications and handling: sport coupes, a drift coupe, pickups and a bus.
- Demo scenes in The City: multiple vehicles, a simple scene and a drift scene.

## Effects

- Damage: meshes, colliders and other parts deformed on impacts, with deterioration of the handling. Repair from an input action or from scripts.
- Multiple ground materials, each with its own grip, drag, tire marks, smoke and dust.
- Audio: engine with simulated gears, turbo, transmission, tire skid, off-road rumble, impacts, body scratches and wind.
- Tire marks and tire smoke.
- Brake lights, a steering wheel turning with the input, and nitro.

!!! example "Image: Damage, tire marks and smoke"

    Three screenshots side by side: a damaged vehicle with deformed body, tire marks with smoke on asphalt, and dust on a soft surface.

    `docs/img/about/features-effects.png`

## Input and camera

- Input System package, with default bindings for keyboard, mouse and gamepad. Each input is an action field that accepts any other action.
- Camera modes: Onboard, Chase, Orbit, Spectator and Free.
- Look around and look back in the Onboard and Chase modes, with mouse and gamepad.
- Per-vehicle camera setup: onboard view, rear view, focus point, chase distance and height.

!!! example "Image: Camera modes"

    The same vehicle seen from the Onboard, Chase, Orbit, Spectator and Free modes, as five thumbnails.

    `docs/img/about/features-camera-modes.png`

## Rendering

- Every shader and material works in the Built-In, Universal and HD render pipelines.
- Tire smoke and dust particles cast shadows in the Universal and HD render pipelines.

## Scripting and integration

- Full C# commented source code.
- A single `VehicleController` component provides fully working vehicle physics. Additional features are optional components.
- Write your own components using the exposed properties and the `onImpact` delegate.
- Built-in pause for vehicles without setting `Time.timeScale` to zero, with single-step.
- Assembly definitions: the scripts compile into the `EVP` and `EVP.Editor` assemblies.
- No unnecessary runtime allocations.

## Editor and tools

- In-Editor readme that reports the project settings that differ from the recommended ones, with a **Fix** button for each.
- AI Skills for your coding agent: project setup, adding and creating vehicles, handling, scripting, cameras, effects and surfaces.
- Telemetry overlay: tire slip and forces, or ground materials, for each wheel.
