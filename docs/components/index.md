---
hide:
  - toc
---

# Component overview

All EVP components are in the `EVP` namespace, in `Assets/EVP6/Scripts`. A vehicle needs only `VehicleController`; every other component is optional.

## Minimal setups

- Player vehicle: `Rigidbody`, body colliders, one `WheelCollider` per wheel, `VehicleController` and `VehicleInput`. See [Add a vehicle to a scene](../get-started/add-vehicle.md) and [Create a vehicle from a 3D model](../guides/vehicles/create-vehicle.md).
- Scene: any camera, or the `Camera Controller` prefab in `Assets/EVP6/Prefabs`. Add the `Ground Materials` prefab for surfaces, tire marks and smoke.

## Vehicle

[VehicleController](vehicle-controller.md)
:   Vehicle physics: tires, steering, motor, brakes, driving aids, aerodynamics.
:   Goes on the vehicle root, with the `WheelCollider`s in children. Adds a `Rigidbody` if missing. Required in every vehicle.

[VehicleInput](vehicle-input.md)
:   Player input from Input System actions: drive, reset, repair, nitro.
:   Goes on the vehicle root, or on the [VehicleManager](vehicle-manager.md) object. Required for player control.

[VehicleAudio](vehicle-audio.md)
:   Engine, turbo, transmission, tire, impact, body drag and wind audio. Gears and rpm are simulated for sound only.
:   Goes on the vehicle root. Adds a `VehicleController` if missing. Optional.

[VehicleDamage](vehicle-damage.md)
:   Deforms the meshes and colliders on impacts; repair.
:   Goes on the vehicle root. Adds a `VehicleController` if missing. Optional.

[VehicleTireEffects](vehicle-tire-effects.md)
:   Tire marks and smoke, from the ground materials.
:   Goes on the vehicle root. Adds a `VehicleController` if missing. Optional.

[VehicleVisualEffects](vehicle-visual-effects.md)
:   Steering wheel rotation and brake lights.
:   Goes on the vehicle root. Adds a `VehicleController` if missing. Optional.

[VehicleCameraSetup](vehicle-camera-setup.md)
:   Per-vehicle camera views and settings for `VehicleCameraController`.
:   Goes on the vehicle root. Optional.

[VehicleTelemetry](vehicle-telemetry.md)
:   On-screen vehicle data and gizmos, for tuning.
:   Goes on the vehicle root, or on the [VehicleManager](vehicle-manager.md) object. Optional.

[VehicleRandomInput](vehicle-random-input.md)
:   Drives the vehicle at random. Example of a custom input component.
:   Goes on the vehicle root. Optional.

## Scene

[VehicleCameraController](vehicle-camera-controller.md)
:   Camera rig with Onboard, Chase, Orbit, Spectator and Free modes, and camera collisions.
:   Goes on the camera rig object, with the `Camera` on it or in a child. Optional.

[VehicleManager](vehicle-manager.md)
:   Switches the player-controlled vehicle among several.
:   Goes on a scene object. Optional.

## Ground materials

[GroundMaterialManager](ground-material-manager.md)
:   Maps physics materials to ground materials: grip, drag, tire marks, particles, surface type.
:   Goes on a scene object, one per scene. Required for surfaces, tire marks and smoke.

[TireMarksRenderer](tire-marks-renderer.md)
:   Draws the tire marks of the ground materials that reference it.
:   Goes on a scene object, usually a child of the `GroundMaterialManager` object. Required for tire marks.

[TireParticleEmitter](tire-particle-emitter.md)
:   Emits the tire smoke or dust of the ground materials that reference it.
:   Goes on a scene object, usually a child of the `GroundMaterialManager` object. Adds a `ParticleSystem` if missing. Required for tire smoke and dust.

## Extra

[VehicleNitro](vehicle-nitro.md)
:   Nitro boost: continuous acceleration or a single impulse.
:   Goes on the vehicle root. Optional.

[CustomGravity](custom-gravity.md)
:   Gravity of any direction and strength for one vehicle.
:   Goes on the vehicle root. Optional.

[FollowHeading](follow-heading.md)
:   Steers the vehicle toward a compass heading.
:   Goes on the vehicle root. Optional.

[RigidbodyPause](rigidbody-pause.md)
:   Pauses and resumes a `Rigidbody`, vehicles included, keeping its velocity.
:   Goes on any object with a `Rigidbody`. Adds a `Rigidbody` if missing. Optional.

[RigidbodyImpulse](rigidbody-impulse.md)
:   Applies a velocity change to a `Rigidbody` on an input action.
:   Goes on any object with a `Rigidbody`. Adds a `Rigidbody` if missing. Optional.

## How they connect

```mermaid
graph LR
  Input[VehicleInput] --> Controller[VehicleController]
  Random[VehicleRandomInput] --> Controller
  Input --> Damage[VehicleDamage]
  Input --> Nitro[VehicleNitro]
  Controller --> Audio[VehicleAudio]
  Controller --> Damage
  Controller --> TireFx[VehicleTireEffects]
  Controller --> VisualFx[VehicleVisualEffects]
  Controller --> Telemetry[VehicleTelemetry]
  Manager[VehicleManager] --> Input
  Manager --> Camera[VehicleCameraController]
  Manager --> Telemetry
  Camera --> Controller
  Camera --> Setup[VehicleCameraSetup]
  Ground[GroundMaterialManager] --> Controller
  Ground --> Marks[TireMarksRenderer]
  Ground --> Particles[TireParticleEmitter]
  TireFx --> Marks
  TireFx --> Particles
```

- `VehicleController` is the core. The input components write its [Vehicle Controls](vehicle-controller.md#vehicle-controls); the add-ons read its state.
- `VehicleCameraController` follows a target vehicle and reads its `VehicleCameraSetup`, if any.
- `VehicleManager` sets the vehicle that the camera follows, that the input drives and that the telemetry shows.
- `GroundMaterialManager` gives each wheel the grip and drag of its surface, and the tire marks and particles that `VehicleTireEffects` uses.
