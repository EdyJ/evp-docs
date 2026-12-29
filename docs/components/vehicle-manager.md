# VehicleManager

Switches the player's control among several vehicles. The selected vehicle gets the input, the telemetry and the camera; the others are left braked. Goes on a scene GameObject. In the demo scene `The City - Multiple vehicles`, the `:Vehicle Manager` GameObject holds it together with a `VehicleInput` and a `VehicleTelemetry`.

- A `VehicleInput` or `VehicleTelemetry` on the manager's GameObject is a common component: the manager retargets it to the selected vehicle.
- Without common components, each vehicle's own `VehicleInput` and `VehicleTelemetry` are enabled only while it's selected.
- A deselected vehicle gets no throttle and full brake.
- At start, every vehicle is deselected, then **Default Vehicle** is selected.

!!! example "Image: VehicleManager Inspector"

    The VehicleManager Inspector of the `:Vehicle Manager` GameObject in `The City - Multiple vehicles`, with Vehicles expanded.

    `docs/img/components/vehicle-manager-inspector.png`

**Vehicles** (`vehicles`)
:   The vehicles to switch among, in selection order.

**Default Vehicle** (`defaultVehicle`)
:   Index in **Vehicles** of the vehicle selected at start. −1 selects none.

**Camera Controller** (`cameraController`)
:   [VehicleCameraController](vehicle-camera-controller.md) whose **Target** follows the selection. Optional.

**Override Vehicle Components** (`overrideVehicleComponents`)
:   Applies when the manager's GameObject has a common `VehicleInput` or `VehicleTelemetry`, to each kind separately:

    - On: the common component drives the selected vehicle, and the vehicles' own components of that kind stay disabled.
    - Off: a vehicle with its own component uses it while selected. The common component serves only the vehicles without one.

## Input Actions

Each field is an `InputActionReference`. The actions are enabled when the component is enabled. An empty action does nothing.

**Previous Vehicle Action** (`previousVehicleAction`)
:   Button. Selects the previous vehicle in **Vehicles**, from the first back to the last.

**Next Vehicle Action** (`nextVehicleAction`)
:   Button. Selects the next vehicle in **Vehicles**, from the last back to the first.

While any action field is empty, the Inspector shows an Info message with an **Assign default actions** button. The button fills only the empty fields, with `Tools/Previous Vehicle` and `Tools/Next Vehicle` of `Assets/EVP6/Settings/EVP Input Actions.inputactions`.

The default bindings are listed in [Demo scenes and controls](../get-started/demo-scenes.md#tools).

## Guides

- [Several vehicles](../get-started/multiple-vehicles.md)

## API

`SelectVehicle()` { #selectvehicle }
:   `void SelectVehicle(int vehicleIdx)`. Deselects the current vehicle and selects the one at `vehicleIdx` in **Vehicles**. −1 leaves no vehicle selected; the camera keeps its target. An index at or above the length of **Vehicles** does nothing.

`SelectPreviousVehicle()` { #selectpreviousvehicle }
:   `void SelectPreviousVehicle()`. Selects the previous vehicle, from the first back to the last. Same as **Previous Vehicle Action**.

`SelectNextVehicle()` { #selectnextvehicle }
:   `void SelectNextVehicle()`. Selects the next vehicle, from the last back to the first. Same as **Next Vehicle Action**.
