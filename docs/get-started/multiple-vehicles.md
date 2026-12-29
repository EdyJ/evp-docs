# Several vehicles

Every player vehicle prefab has its own enabled `VehicleInput`, so several vehicles in a scene respond to the same controls at once. A `VehicleManager` lets the player drive one at a time:

- It enables the input of the selected vehicle and keeps the others braked.
- It moves the camera to the selected vehicle.
- A `VehicleInput` or `VehicleTelemetry` on its own GameObject follows the selection.

```mermaid
graph LR
  Next[Next / Previous Vehicle] --> Manager[VehicleManager]
  Manager -->|Target| Camera[VehicleCameraController]
  Manager -->|enabled, or target| Input[VehicleInput]
  Manager -->|enabled, or target| Telemetry[VehicleTelemetry]
  Manager -->|full brake| Others[Other vehicles]
  Camera --> Selected[Selected vehicle]
  Input --> Selected
  Telemetry --> Selected
```

`The City - Multiple vehicles` in `Assets/EVP6/Scenes` is set up this way.

## Switch between vehicles

1. Add the vehicles and the `Camera Controller`, as in [Add a vehicle to a scene](add-vehicle.md).
2. Create a GameObject with **GameObject > Create Empty**, name it `Vehicle Manager`, and add a `VehicleManager` component.
3. In **Vehicles**, add the vehicles the player drives, in the order they are selected.
4. Set **Default Vehicle** to the index selected at start, or `-1` to start with none.
5. Drag the `Camera Controller` into **Camera Controller**.
6. Check that **Previous Vehicle Action** and **Next Vehicle Action** have their actions. If any is empty, press **Assign default actions** in the message below them.
7. Enter Play mode.

Only the selected vehicle responds to the controls, and the camera follows it. <kbd>Tab</kbd> or <kbd>Page Down</kbd> selects the next vehicle, <kbd>Page Up</kbd> the previous one. The other vehicles stay braked.

!!! example "Image: VehicleManager Inspector"

    The Inspector of a Vehicle Manager GameObject: VehicleManager with three vehicles in Vehicles, the Camera Controller assigned and both input actions set, and a VehicleTelemetry below it.

    `docs/img/get-started/vehicle-manager-inspector.png`

Your scripts can select a vehicle too: see the [VehicleManager API](../components/vehicle-manager.md#api).

## Show the telemetry

The telemetry shows the speed and, per wheel, the suspension compression, tire slip and forces of the selected vehicle.

1. Add a `VehicleTelemetry` component to the `Vehicle Manager` GameObject.
2. If any action field is empty, press **Assign default actions** in the message below them.
3. Enter Play mode.

<kbd>Y</kbd> shows and hides the telemetry, <kbd>Shift</kbd> + <kbd>Y</kbd> switches between tire and ground material data. **Gizmos** also draws the tire forces in the Scene and Game views.

A `VehicleTelemetry` on another GameObject shows only the vehicle in its **Target**.

## One input for all vehicles

A `VehicleInput` on the `Vehicle Manager` GameObject drives whichever vehicle is selected. **Override Vehicle Components** applies when the vehicles also have their own `VehicleInput` or `VehicleTelemetry`:

- On (default): the manager's components serve the selected vehicle, and the vehicles' own are disabled.
- Off: the vehicles' own components are used, and the manager's are disabled.

## Vehicles that drive themselves

1. Add a `VehicleRandomInput` component to the vehicle.
2. Remove or disable its `VehicleInput`.
3. Leave the vehicle out of **Vehicles** in the `VehicleManager`.

The `L200-Green-AI` prefab is set up this way. `VehicleRandomInput` drives at random and avoids nothing: for a real AI driver, see [AI drivers and path following](../scripting/recipes/ai-drivers.md).
