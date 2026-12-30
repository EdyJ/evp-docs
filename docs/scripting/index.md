# Scripting overview

EVP includes its full C# source. Your scripts drive the vehicles and read their state through the public members of the EVP components. Each component page ends with an API section listing them.

## Namespace and assemblies

- All the EVP types are in the `EVP` namespace: add `using EVP;` to your scripts.
- The runtime scripts compile into the assembly `EVP`, and the editor scripts into `EVP.Editor`.
- Your scripts outside assembly definitions see the EVP types directly.
- A script in an assembly definition of yours needs `EVP` in the **Assembly Definition References** of that assembly definition.

## The vehicle inputs

A vehicle is driven through four public fields of `VehicleController`: `steerInput`, `throttleInput`, `brakeInput` and `handbrakeInput` ([Vehicle Controls](../components/vehicle-controller.md#vehicle-controls)). The controller reads them on every physics step, whoever writes them:

```mermaid
graph LR
  Actions[Input Actions] --> Input[VehicleInput]
  Input --> Inputs["steerInput, throttleInput,<br/>brakeInput, handbrakeInput"]
  Script[Your script or AI] --> Inputs
  Inputs --> Controller[VehicleController]
  Controller --> Wheels[WheelColliders]
```

`VehicleInput` writes all four on every physics step. A vehicle has one writer at a time: disable `VehicleInput` on a vehicle your script drives. See [Drive a vehicle from code](drive-from-code.md#write-the-inputs).

## Execution order

The package sets this order in the import settings of its scripts:

1. `VehicleInput`: −500.
2. `FollowHeading`: −200.
3. `VehicleController` and the other components: default time.

A script that changes the inputs `VehicleInput` writes must run between `VehicleInput` and `VehicleController`, as `FollowHeading` does. Give it an order between −500 and 0, for example with `[DefaultExecutionOrder(-200)]`. [Static burnout](recipes/static-burnout.md) works this way.

## Your own components

`VehicleController` doesn't know about its add-ons: `VehicleAudio`, `VehicleDamage` and the others read its public state or write its inputs. Your components work the same way:

- Read the state of the vehicle: [Read the vehicle state](read-state.md).
- React to collisions through [`onImpact`](../components/vehicle-controller.md#onimpact): [Impacts, damage and vehicle health](impacts-damage.md#impacts).
- Check [`paused`](../components/vehicle-controller.md#paused) in components that advance over time, and skip their update while it's `true`.
- Get the `VehicleController` with `GetComponent` in `OnEnable`, and declare `[RequireComponent(typeof(VehicleController))]` on components that go on the vehicle.

## Basics

- [Drive a vehicle from code](drive-from-code.md)
- [Read the vehicle state](read-state.md)
- [Impacts, damage and vehicle health](impacts-damage.md)
- [Reset, respawn and pause](reset-pause.md)
- [Create vehicles at runtime](runtime-vehicles.md)
- [Control the camera from code](camera-from-code.md)
- [Custom gravity and moving platforms](gravity-platforms.md)

## Recipes

The scripts on these pages aren't part of the package: copy them into your project.

- [Simulate a manual gearbox](recipes/manual-gearbox.md)
- [Differential presets](recipes/differential.md)
- [Static burnout](recipes/static-burnout.md)
- [AI drivers and path following](recipes/ai-drivers.md)
- [Networked multiplayer](recipes/networking.md)
- [Many vehicles and performance](recipes/performance.md)
