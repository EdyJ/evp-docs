# Changelog

!!! note "Upgrading from EVP 5"

    See [Upgrading from EVP 5](../faq/index.md#upgrading-from-evp-5) in the FAQ.

## 6.0.1

### Features

- New AI Skill `evp-upgrade-from-evp5` for your coding agent: updates the scripts, scenes and prefabs of a project from EVP 5.

### Improvements

- Components with input actions show a message in the Inspector when any of them is empty, with a button that assigns the default actions.
- `VehicleInput`: several components can be edited at once in the Inspector.
- AI Skills: corrected and extended instructions.

### Fixes

- Fixed `ResetVehicle` putting the vehicle upright relative to the world vertical instead of the gravity
- Fixed exception in `VehicleManager.SelectVehicle` when the index is equal to the number of vehicles
- Fixed wrong percent sign in the ground material mode of `VehicleTelemetry`
- Fixed wrong tooltips of Brake Balance in `VehicleController` and Max Node Rotation in `VehicleDamage`

## 6.0

**Upgrading from 5.5.3 or earlier:** the package folder is now `EVP6`. Delete the old `EVP5` folder before importing this version. If you keep files of your own in `EVP5`, move them out first. References from your scenes and prefabs to the assets of the package are preserved, except where noted in Breaking changes. Then run the AI Skill `evp-upgrade-from-evp5` in your coding agent: it updates your scripts, scenes and prefabs for the Breaking changes.

### Features

- Input System:
    - All input is read through the Input System package, with default bindings for keyboard, mouse and gamepad in `Settings/EVP Input Actions`.
    - Each input of the components is an action field that can be assigned to any other action.
- `VehicleInput` (formerly `VehicleStandardInput`):
    - Auto Reverse options: Delay, the time stopped before the pedals change the direction; Direct Throttle, to drive forward at once while in reverse; and Latch Stop, to stay stopped after braking until the brake is released and pressed again.
    - Brake Hold: keeps the brake applied when it is released at low speed or the vehicle stops, until the throttle releases it. Enabled by default.
    - Individual smoothing rates for steering, throttle, brake and handbrake.
    - Repair and nitro actions, applied to the `VehicleDamage` and `VehicleNitro` components of the vehicle.
- `VehicleCameraController`:
    - Camera modes are now Onboard, Chase, Orbit, Spectator and Free, with an action to select each one directly (F1 to F5).
    - Look around in the Onboard and Chase modes, with mouse and gamepad.
    - Look back in the Onboard and Chase modes.
    - Gamepad look in the Orbit and Free modes.
    - Options to invert the horizontal and vertical look.
    - The camera can be moved in the Spectator and Free modes with the numeric keypad by default.
- `VehicleCameraSetup` (formerly `VehicleViewConfig`): rear view for the Onboard mode, either from its own transform or turning the onboard view.
- `VehicleController`: new property `absoluteSpeed`, the magnitude of the velocity in any direction.
- `VehicleNitro`: new field `nitroInput` to control the nitro from scripts.
- Every shader and material works in the Built-In, Universal and HD render pipelines. The vehicle and city materials use the new `EVP Lit` Shader Graphs instead of the Built-In Standard shader.
- In-Editor readme: selected once per Editor session until it's dismissed for the current version. Its Project Settings section reports the settings that differ from the recommended ones, with a Fix for each.
- AI Skills for your coding agent in `Agents/Skills`: project setup, adding and creating vehicles, handling, scripting, cameras, effects and surfaces. The files `AGENTS.md` and `CLAUDE.md` in the package folder direct the agents to them.
- Assembly definitions: the scripts compile into the assemblies `EVP` and `EVP.Editor`. Scripts in your own assembly definitions can use EVP by adding `EVP` to their references. Scripts outside assembly definitions see EVP as before.

### Improvements

- Auto Reverse keeps the driving direction while a pedal or the handbrake is pressed. A vehicle moving backwards after a spin with the brake pressed now brakes instead of accelerating in reverse.
- Camera damping is independent of the frame rate.
- Camera collisions: the camera returns smoothly to its position after a collision, at the rate in `collisionDamping`.
- No unnecessary runtime allocations in collisions, impact sounds, brake lights and telemetry.
- `VehicleDamage`: faster deformation and repair.
- `TireMarksRenderer`: only the new and the fading marks are sent to the GPU. `maxMarks` is 3000 by default, up to 16000.
- `VehicleVisualEffects`: brake lights react to lighter braking.
- `VehicleTelemetry`: sharper text in builds. The font is now DejaVu Sans Mono instead of Vera Mono.
- Sport Coupe II: updated handling while braking.
- The city and ramp models include lightmap UVs and use less memory.
- Package folders rearranged:
    - `Audio`, `Vehicles`, `Visual Effects` and `World` are now in `Art`, along with the new `Fonts` and `Shaders`.
    - `Physic Materials` is now `Physics Materials`.
    - The vehicle prefabs are in `Prefabs/Vehicles`. `The City` and `Ramp` are in `Prefabs/Demo World`.
    - The prefab `Ground Material Manager` is now `Ground Materials`.
- The readme is now a markdown file instead of a PDF.

### Fixes

- Fixed impacts being processed multiple times after disabling and enabling `VehicleAudio` or `VehicleDamage`
- Fixed memory leak in `VehicleDamage` when deforming colliders
- Fixed `VehicleInput` overriding the steering of `FollowHeading`
- Fixed the camera turning in the wrong direction on fast rotations in the Orbit and Free modes
- Fixed the starting angle of the Orbit and Free modes when the camera is looking up
- Fixed the Chase camera when the time scale is zero and `useUnscaledTime` is disabled

### Breaking changes

- Unity 6000.0 or later is required.
- The Input System package (`com.unity.inputsystem`) is required, with Active Input Handling set to "Input System Package (New)" or "Both". The components no longer read the Input Manager.
- The Shader Graph package (`com.unity.shadergraph`) is required in the Built-In render pipeline. The readme reports it and installs it.
- In the Built-In render pipeline the tire marks don't receive shadows, and the smoke and dust particles cast solid square shadows. The EVP 5 shaders in `Visual Effects/Shaders` support both. To use them, copy them into your project, rename them in their `Shader` line (they have the same names as the new Shader Graphs), and select them in the materials of `Art/Visual Effects/Tire marks` and `Art/Visual Effects/Tire particles`.
- The action fields are empty in the components already in your own prefabs and scenes. Assign them from `Settings/EVP Input Actions`, action maps `Vehicle`, `Camera` and `Tools`. Components added from now on, and instances of the prefabs of the package, have them assigned.
- Scripts of your own inside the package folder compile into the `EVP` assembly and can't reference the scripts of your project. Move them out of the package folder.
- Removed the settings packages `Project Settings - Input` and `Project Settings - Physics`. The readme reports and fixes the recommended settings.
- `VehicleStandardInput` is renamed to `VehicleInput`. Components already in prefabs and scenes are kept. Scripts that reference the class by name must be updated.
- `VehicleInput`:
    - `continuousForwardAndReverse` is renamed to `autoReverse`. Serialized values are kept.
    - Removed `throttleAndBrakeInput` and the `ThrottleAndBrakeInput` enum. Throttle and brake are always separate inputs.
    - Removed `steerAxis`, `throttleAndBrakeAxis`, `throttleAxis`, `brakeAxis`, `handbrakeAxis` and `resetVehicleKey`. Replaced by `steerAction`, `throttleAction`, `brakeAction`, `handbrakeAction` and `resetAction`.
    - With `autoReverse` off, the vehicle drives in reverse with the throttle while `reverseAction` is held, instead of with the brake while Left / Right Ctrl is held.
    - Input smoothing no longer comes from the Input Manager sensitivity and gravity. Each input has its own rates in `steer` (`AxisRates`), `throttle`, `brake` and `handbrake` (`SliderRates`).
    - Brake Hold is enabled in existing components. Disable `brakeHold` for the previous behavior.
- `VehicleCameraController`:
    - Renamed camera modes: `CameraAttachTo` → `CameraOnboard`, `CameraSmoothFollow` → `CameraChase`, `CameraMouseOrbit` → `CameraOrbit`, `CameraLookAt` → `CameraSpectator`. `Mode.AttachTo`, `Mode.SmoothFollow`, `Mode.MouseOrbit`, `Mode.LookAt` → `Mode.Onboard`, `Mode.Chase`, `Mode.Orbit`, `Mode.Spectator`. Fields `attachTo`, `smoothFollow`, `mouseOrbit`, `lookAt` → `onboard`, `chase`, `orbit`, `spectator`. The serialized mode and the settings that remain in `chase`, `orbit` and `spectator` are kept.
    - Removed `changeCameraKey`, `CameraMode.hotKey`, `CameraMode.GetInputForAxis` and the axis name fields of the modes (`horizontalAxis`, `verticalAxis`, `distanceAxis`, `fovAxis`, `forwardAxis`, `sidewaysAxis`, `upwardsAxis`). Replaced by `nextModeAction`, `onboardModeAction`, `chaseModeAction`, `orbitModeAction`, `spectatorModeAction`, `freeModeAction`, `lookAction`, `lookRateAction`, `lookDirectionAction`, `zoomAction` and `moveAction`.
    - Removed `CameraMode.controller`. The methods of `CameraMode` take a single `CameraContext`, which carries the rig, the target, its settings and the input values.
    - Removed `followCenterOfMass`, `SetViewConfig` and `cameraCollisions`. The camera aims at the center of mass unless `VehicleCameraSetup.focusPoint` is assigned. Set `collisionMask` to Nothing to disable the camera collisions.
    - `target` is no longer replaced with the look-at point of the vehicle.
    - Settings moved out of the modes. Serialized values are not kept:
        - `distance`, `height` and `rotationDamping` of `CameraSmoothFollow` → `chaseDistance`, `chaseHeight` and `chaseDamping` in `vehicleDefaults`.
        - `distance`, `minDistance` and `minVerticalAngle` of `CameraMouseOrbit` → `chaseDistance`, `orbitMinDistance` and `orbitMinAngle` in `vehicleDefaults`.
        - `minFov`, `maxFov`, `fovSpeed` and `fovDamping` of `CameraLookAt` and `CameraFree` → `zoom`, shared by both modes.
        - `movementSpeed` and `movementDamping` of `CameraLookAt` and `CameraFree` → `speed` and `damping` in `movement`, shared by both modes.
    - `CameraSmoothFollow.viewHeightRatio` is renamed to `CameraChase.aimHeightRatio`. Serialized values are kept.
    - Removed `attachTarget` of `CameraAttachTo` (use `VehicleCameraSetup.onboardView`), `lookBehind` (use `lookBackAction`) and `followVelocity` of `CameraSmoothFollow`, `resetOnEnable` of `CameraMouseOrbit`, `targetRadius` of `CameraLookAt`, `adjustFov` of `CameraFree`, and `enableMovement`, `adjustNearPlane` and `nearPlaneAtMinFov` of `CameraLookAt` and `CameraFree`.
- `VehicleViewConfig` is renamed to `VehicleCameraSetup`. Components already in prefabs and scenes are kept. Scripts that reference the class by name must be updated.
    - `driverView` → `onboardView` and `lookAtPoint` → `focusPoint`. Serialized values are kept.
    - `viewDistance`, `viewHeight`, `viewDamping`, `viewMinDistance` and `viewMinHeight` → `chaseDistance`, `chaseHeight`, `chaseDamping`, `orbitMinDistance` and `orbitMinAngle` in `settings`. Serialized values are not kept.
    - Removed `targetDiameter`.
- `VehicleDamage`: removed `enableRepairKey` and `repairKey`. The vehicle is repaired with `repairAction` of `VehicleInput`, or calling `Repair` from scripts.
- `VehicleNitro`: removed `key`. The nitro is fired with `nitroAction` of `VehicleInput`, or setting `nitroInput` from scripts.
- `VehicleManager`: removed `previousVehicleKey`, `nextVehicleKey` and `alternateNextVehicleKey`. Replaced by `previousVehicleAction` and `nextVehicleAction`.
- `VehicleTelemetry`: removed `toggleKey`. Replaced by `toggleAction` and `nextModeAction`. `font` must be a dynamic font, otherwise the default font is used.
- `RigidbodyPause`: removed `key`. Replaced by `pauseAction`.
- `RigidbodyImpulse`: removed `key`. Replaced by `impulseAction`.
- `SceneTools`: removed `hotkeyReset` and `hotkeyTime`. Replaced by `reloadSceneAction` and `slowMotionAction`.
- `VehicleController.RpmToW` and `VehicleController.WToRpm` are constants, and `WheelData.s_nonExistingMaterial` is read-only.
- `WheelData.lastPhysicMaterial`, `GroundMaterial.physicMaterial` and `GroundMaterialManager.GetGroundMaterial` use the Unity 6 type `PhysicsMaterial`.
- The tire mark and tire particle shaders are now Shader Graphs with the same names and properties. Materials of your own that use them must be assigned the shader again. Removed the shader `EVP Tire Marks Debug`.
- Removed the font `VeraMono`. Components of your own that use it must be assigned `DejaVuSansMono` in `Art/Fonts`.

## 5.5.3

Released: Sep 3, 2025

- Fix for Unity not respecting the WheelCollider settings in some situations

## 5.5.2

- Hotfix: Fix minimum spring rate in WheelCollider

## 5.5.1

- Hotfix: Ensure WheelCollider settings are properly applied

## 5.5

- Any Physics.gravity direction or magnitude is now supported
- Vehicles support custom gravity independently of the Physics.gravity setting
- Added CustomGravity script to demonstrate how to use custom gravity in vehicles
- Removed obsolete WheelCollider sprung mass stuff

## 5.4

### Improvements

- Updated stunt ramp to be more effective
- Improved physics materials, friction and collisions
- Updated Project Settings for better physics configuration
- Optimized generation of tire marks
- Added tooltips to the VehicleDamage inspector

### Fixes

- Fixed particle shaders in some hardware
- Fixed vehicles with multiple colliders being changed to layer 2
- Fixed new physics materials being instantiated incorrectly
- Fixed applying excessive reaction force on less-massive rigidbodies

## 5.3 SP1

### Features

- Added input settings for camera movement
- VehicleController script exposes front and rear axle positions
- VehicleStandardInput: added option to remove throttle on handbrake
- VehicleDamage: new method RepairImmediate to repair the vehicle instantly
- CameraController: added option to reset the camera orbit mode when enabled

### Improvements

- VehicleStandardInput now restores car's input values when disabled
- VehicleDamage: added fail-safe warnings on missing meshes
- VehicleAudio can now simulate vehicles with 1 gear (i.e. go-kart)

### Fixes

- Fixed warning in Camera Controller prefab
- Fixed warning on importing L200 collider
- Reorganized folders and file names
- Fixed nullptr exception when Wheel Position Mode is Fast
- Fixed skidmarks being incorrectly drawn in some cases

## 5.3

### Features

- Camera: new auto-field of view feature
- Camera: new free camera mode
- VehicleController: built-in pause and single-step

### Improvements

- Tested on Unity 2017.3, 2018.0, and still compatible with Unity 5
- Ensured FollowHeading component to override input scripts
- Now using simple lighting in all sample scenes

### Fixes

- Fixed C# compilation error on recent Unity versions
- Fixed runtime errors on terrain textures on recent Unity versions

## Original

Released: Mar 10, 2011
