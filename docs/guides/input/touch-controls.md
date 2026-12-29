# Touch controls

Add on-screen controls to drive a vehicle on touch screens. The Input System on-screen controls (`OnScreenStick`, `OnScreenButton`) feed a virtual gamepad: bound to the gamepad paths of the default bindings, they drive `VehicleInput` with no code.

!!! example "Image: On-screen controls"

    The Game view in the Device Simulator: a vehicle in The City, a stick at the bottom left, the Throttle, Brake and Handbrake buttons at the bottom right, and Reset at the top right.

    `docs/img/guides/touch-controls.png`

## Requirements

- The Unity UI package (`com.unity.ugui`).
- The vehicle has a `VehicleInput` with the default actions, or actions with the same gamepad bindings ([Demo scenes and controls](../../get-started/demo-scenes.md#controls)).

## Add the controls

1. **GameObject > UI > Canvas**. Unity also creates an EventSystem.
2. Select the EventSystem. If its Inspector offers to replace the Standalone Input Module with the Input System UI Input Module, click it.
3. In the Canvas Scaler of the Canvas, set **UI Scale Mode** to **Scale With Screen Size**.
4. Steering stick:
    1. **GameObject > UI > Image** under the Canvas, anchored at the bottom left. This is the stick background.
    2. Another Image as its child, centered and smaller. This is the knob.
    3. Add **On-Screen Stick** to the knob and set **Control Path** to `<Gamepad>/leftStick`.
    4. Set **Movement Range** to about half the size of the background.
5. Pedal buttons: for each row of the table, add an Image under the Canvas, anchored at the bottom right, with an **On-Screen Button** and its **Control Path**.

    | Button | Control Path |
    |---|---|
    | Throttle | `<Gamepad>/rightTrigger` |
    | Brake | `<Gamepad>/leftTrigger` |
    | Handbrake | `<Gamepad>/buttonSouth` |

6. Optional: more buttons with the paths of other actions, such as `<Gamepad>/start` for Reset.
7. Enter Play mode and drive with the mouse, or with touches in the Device Simulator (**Window > General > Device Simulator**).

Steer reads only the horizontal axis of the stick. Brake also drives in reverse when stopped, as with the keyboard ([Auto Reverse](player-input.md#auto-reverse)).

The mouse presses one control at a time. Steering while holding Throttle needs touches on a device.

## Write the inputs from UI code

For controls that aren't Input System devices (sliders, a steering wheel image, tilt), skip `VehicleInput`: disable it and write the four inputs of the `VehicleController` from your UI code. See [Drive a vehicle from code](../../scripting/drive-from-code.md#write-the-inputs).

## See also

- [Bindings, gamepads and steering wheels](bindings.md)
- [VehicleInput](../../components/vehicle-input.md)
