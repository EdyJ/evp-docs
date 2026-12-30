# FAQ

## Installing and upgrading

### Which Unity versions and render pipelines does EVP 6 support?

Unity 6000.0 or later, in the Built-In, Universal and HD render pipelines. The Asset Store serves the EVP version that matches your Unity version.

→ [Requirements](../get-started/installation.md#requirements)

### Upgrading from EVP 5

1. Upgrade the project to Unity 6000.0 or later.
2. Install and enable the Input System package.
3. Delete the `EVP5` folder. If you keep files of your own in `EVP5`, move them out first.
4. Import EVP 6.
5. Ask your coding agent to upgrade the project from EVP 5 with the skill `evp-upgrade-from-evp5`.

→ [AI Skills](../get-started/ai-skills.md)

### Do I keep Active Input Handling on Both?

Yes, while your scripts use `UnityEngine.Input`: **Input System Package (New)** disables it. EVP works with either.

→ [Requirements](../get-started/installation.md#requirements)

### Where do I buy EVP?

On the [Unity Asset Store](https://assetstore.unity.com/packages/tools/physics/edy-s-vehicle-physics-403).

## About EVP

### Does EVP simulate the engine, gearbox, clutch or differential?

No. `VehicleController` applies a drive force that decreases with speed up to **Max Speed Forward**. The gear and engine rpm in `VehicleAudio` (`simulatedGear`, `simulatedEngineRpm`) are simulated for sound only. Scripts can imitate gears or differentials by changing the controller parameters at runtime.

→ [Simulate a manual gearbox](../scripting/recipes/manual-gearbox.md), [Differential presets](../scripting/recipes/differential.md)

### Does EVP use the WheelCollider friction curves?

No. EVP sets the WheelCollider friction stiffness to zero and computes the tire forces itself, from **Tire friction**, the drive and brake slip parameters and the grip of the ground material. There is no tire formula such as Pacejka.

→ [WheelCollider settings](../components/vehicle-controller.md#wheelcollider-settings)

### How is EVP different from Vehicle Physics Pro?

They are separate products. EVP's parameters control the handling directly, for gameplay. Vehicle Physics Pro (VPP) simulates each part of the vehicle from real-world specifications.

→ [Which one to use](../about/evp-and-vpp.md#which-one-to-use)

### Is the source code included? Can I write my own components?

Yes. The full C# source is included, in the `EVP` namespace. Your components read and write the public members of the EVP components, and can subscribe to events such as [`VehicleController.onImpact`](../components/vehicle-controller.md#onimpact). Scripts in your own assembly definitions add `EVP` to their references.

→ [Scripting overview](../scripting/index.md)

### Is EVP suitable for multiplayer?

Yes. Vehicles are standard rigidbodies driven by four inputs, so any networking system can synchronize them. EVP includes no networking code. Client-side prediction with rollback isn't possible: the internal state of the `WheelCollider` can't be read or restored.

→ [Networked multiplayer](../scripting/recipes/networking.md#client-side-prediction-and-rollback)

### Which platforms does it run on?

Every platform Unity supports, including WebGL.

### Can I simulate soft bodies or realistic suspension geometry?

No. EVP doesn't simulate soft bodies. Suspension is the `WheelCollider`'s, and EVP adjusts the force application points for gameplay. For realistic suspension, see Vehicle Physics Pro.

→ [EVP and VPP](../about/evp-and-vpp.md)

### Can I make motorcycles?

Not directly, and no example is included. Put the motorcycle model on a vehicle with three or four wheels and animate the model from script.

### How many wheels can a vehicle have?

From 1 to 20. It's a PhysX limit on the WheelColliders of a rigidbody.

### Will there be an ECS / DOTS version?

There are no plans for an Entity Component System (ECS) / Data-Oriented Technology Stack (DOTS) version.

## Input and control

### How do I add touch controls for mobile?

Either bind Input System on-screen controls to the gamepad paths of the default bindings, or write the `VehicleController` inputs from your UI code.

→ [Touch controls](../guides/input/touch-controls.md)

### How do I use a gamepad or change the bindings?

The gamepad is bound by default: left stick steers, the triggers are throttle and brake, Button South is the handbrake. To change the bindings, edit a copy of `Assets/EVP6/Settings/EVP Input Actions.inputactions` and assign its actions to the action fields of the components.

→ [Edit the bindings](../guides/input/bindings.md#edit-the-bindings)

### How do I control a vehicle from a script or an AI?

Write the inputs of `VehicleController` from your script: `steerInput`, `throttleInput` (negative drives in reverse), `brakeInput` and `handbrakeInput`. Disable or remove `VehicleInput` on that vehicle, so it doesn't overwrite them.

→ [Drive a vehicle from code](../scripting/drive-from-code.md), [AI drivers and path following](../scripting/recipes/ai-drivers.md)

### How do I stop fully before reversing?

Enable **Latch Stop** under **Auto Reverse** in `VehicleInput`: after braking to a stop, the brake must be released and pressed again to drive in reverse.

→ [Stop fully before reversing](../guides/input/player-input.md#stop-fully-before-reversing)

### Why does the vehicle stay braked after stopping?

**Brake Hold** in `VehicleInput` is enabled by default: the brake stays applied when it's released at low speed or the vehicle stops, until the throttle releases it. Disable **Brake Hold** to release the brake with the pedal.

→ [Brake Hold](../guides/input/player-input.md#brake-hold)

### How do I switch between several player vehicles?

Add the vehicles to a `VehicleManager`. It switches the player vehicle, and moves the input, the camera and the telemetry to it.

→ [Switch between vehicles](../get-started/multiple-vehicles.md#switch-between-vehicles)

## Handling

### How do I get a higher top speed or faster acceleration?

Raise **Max Speed Forward** (m/s) for the top speed, and **Max Drive Force** (N) and **Force Curve Shape** for the acceleration. **Aerodynamic Drag** limits the effective top speed: if raising **Max Speed Forward** makes no difference, lower the drag.

→ [Speed and acceleration](../guides/handling/speed-acceleration.md)

### What are the best settings for an arcade car?

There are no best settings. Start from the shipped vehicle closest to the feel you want, and adjust it. Higher **Tire friction** gives more grip and less sliding, higher **Anti-roll** keeps the body flat in corners, and a higher **Force Curve Shape** keeps the drive force up to high speed.

→ [Arcade setups](../guides/handling/tuning-basics.md#arcade-setups), [Reference setups](../guides/handling/reference-setups.md)

### How do I make a car drift?

Start from the `Sport Coupe Drift` prefab, used in the scene `The City - Simple Scene - Drift`.

→ [Drift](../guides/handling/drift.md)

### How do I match a real car?

EVP can resemble the feel of a real car, not simulate it accurately: its parameters control the behavior directly and have no real-world counterpart. Start from the shipped vehicle most similar to it, and tune from there.

→ [Matching a real car](../guides/handling/tuning-basics.md#matching-a-real-car)

### How do I do a static burnout?

With an input script: on throttle and brake at a standstill, it marks the front wheels as handbrake wheels and sends the brake input to the handbrake.

→ [Static burnout](../scripting/recipes/static-burnout.md)

## Camera

### Can I use EVP with VR?

Yes. For virtual reality (VR), keep the `Camera` in a child GameObject of the camera controller, as in the `Camera Controller` prefab: head tracking then moves the camera inside the rig without fighting the controller.

→ [VehicleCameraController](../components/vehicle-camera-controller.md)

## Effects, audio and damage

### How do I match the engine sound to my vehicle?

In `VehicleAudio`, set the pitch and rpm ranges, then **Gears**, **Gear Down Rpm** and **Gear Up Rpm**, then **Wheels To Engine Ratio**, so the top gear is reached before the top speed.

→ [Match the engine sound to a vehicle](../guides/effects/audio.md#match-the-engine-sound-to-a-vehicle)

### What are Meshes, Colliders and Nodes in VehicleDamage?

- **Meshes:** the visual meshes deformed on impacts, such as the body. Not the wheels.
- **Colliders:** the mesh colliders deformed on impacts, so later contacts use the dented shape.
- **Nodes:** transforms moved and rotated by nearby impacts. Add the WheelCollider transforms to degrade the handling, or the steering wheel.

The damage values ([`meshDamage`](../components/vehicle-damage.md#meshdamage), [`colliderDamage`](../components/vehicle-damage.md#colliderdamage), [`nodeDamage`](../components/vehicle-damage.md#nodedamage)) are levels, not percentages.

→ [Meshes, Colliders and Nodes](../guides/effects/damage.md#meshes-colliders-and-nodes)

### How do I add vehicle health or disable a wrecked vehicle?

Subscribe to [`VehicleController.onImpact`](../components/vehicle-controller.md#onimpact) or read the damage levels of `VehicleDamage`, and disable `VehicleInput` when your health value runs out.

→ [Impacts, damage and vehicle health](../scripting/impacts-damage.md#vehicle-health)

### How do I make wheels that don't spin?

Set **Wheel Update Rate** to **Disabled** in `VehicleController`. The wheel meshes are then never moved: no spin, suspension or steering. Tire marks and smoke don't appear either.

→ [Visual Wheels](../components/vehicle-controller.md#visual-wheels)

### How do I add brake lights?

With `VehicleVisualEffects`: it swaps the material of the brake lights while braking.

→ [Brake lights](../guides/effects/lights-steering-nitro.md#brake-lights)

## Performance

### How does EVP perform on mobile, and with many vehicles?

The vehicle physics is lightweight. Tire marks and smoke cost the most: configure them for your platform. For distant vehicles, disable the add-ons (audio, tire effects, visual effects).

→ [Tire marks and smoke performance](../guides/effects/tire-marks-smoke.md#performance), [Add-ons of distant vehicles](../scripting/recipes/performance.md#add-ons-of-distant-vehicles)
