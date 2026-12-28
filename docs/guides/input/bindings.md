# Bindings, gamepads and steering wheels

EVP reads player input through the Input System. Each component has action fields that reference actions of `EVP Input Actions` (`Assets/EVP6/Settings`), which binds keyboard, mouse and gamepad. To change a binding, edit a copy of that asset or assign your own actions.

!!! example "Image: EVP Input Actions editor"

    The Input Actions editor with `EVP Input Actions` open, the `Vehicle` map selected and the bindings of Steer expanded.

    `docs/img/guides/evp-input-actions-editor.png`

## Default bindings

`Vehicle` map, read by `VehicleInput`:

| Action | Keyboard | Gamepad |
|---|---|---|
| Steer | <kbd>A</kbd> / <kbd>D</kbd>, <kbd>←</kbd> / <kbd>→</kbd> | Left stick |
| Throttle | <kbd>W</kbd>, <kbd>↑</kbd> | Right trigger |
| Brake (reverse when stopped) | <kbd>S</kbd>, <kbd>↓</kbd> | Left trigger |
| Handbrake | <kbd>Space</kbd> | Button South (A / Cross) |
| Reverse (hold, with Throttle) | <kbd>Ctrl</kbd> | Button East (B / Circle) |
| Reset | <kbd>Enter</kbd> | Start |
| Repair | <kbd>R</kbd> | Select |
| Nitro | <kbd>N</kbd> | Button West (X / Square) |

`Camera` map, read by `VehicleCameraController`:

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Next Mode | <kbd>C</kbd> | Button North (Y / Triangle) |
| Onboard, Chase, Orbit, Spectator, Free Mode | <kbd>F1</kbd> – <kbd>F5</kbd> | |
| Look | Mouse | |
| Look Rate, Look Direction | | Right stick |
| Look Back | <kbd>V</kbd> | Right stick press |
| Zoom | Mouse wheel | |
| Move | Numpad <kbd>8</kbd> / <kbd>2</kbd> (or <kbd>5</kbd>), <kbd>4</kbd> / <kbd>6</kbd>, <kbd>9</kbd> / <kbd>3</kbd> | |

The `Tools` map holds the demo and debug helpers: vehicle switching, pause, telemetry.

## Gamepads

A gamepad works with no setup: every `Vehicle` action has a gamepad binding, and so do Next Mode, look and Look Back in the `Camera` map. The bindings use the generic `<Gamepad>` paths, so they apply to any gamepad the Input System recognizes.

## Edit the bindings

1. In the Project window, select `Assets/EVP6/Settings/EVP Input Actions` and press <kbd>Ctrl</kbd> + <kbd>D</kbd>.
2. Move the copy to a folder of your project, outside `Assets/EVP6`.
3. Double-click the copy to open it in the Input Actions editor.
4. Add, change or delete bindings in the `Vehicle` and `Camera` maps, and save.
5. Expand the copy in the Project window: it lists one reference per action.
6. Drag each reference onto the matching action field of `VehicleInput` in the vehicle, and of `VehicleCameraController` in the camera rig.

Editing `EVP Input Actions` in place also works, but a package update overwrites it.

!!! note "Assign default actions"

    **Assign default actions** fills empty fields with the actions of `EVP Input Actions`, not of your copy. See [Player input options](player-input.md).

## Use your own actions

Assign references of your own actions asset to the action fields. The components enable the referenced actions themselves. Each action must produce the value its field expects:

| Field | Value |
|---|---|
| **Steer Action** | Axis, −1 (left) to 1 (right) |
| **Throttle Action**, **Brake Action**, **Handbrake Action** | Axis, 0 to 1 |
| **Reverse Action**, **Reset Action**, **Repair Action**, **Nitro Action** | Button |
| **Next Mode Action**, **Onboard Mode Action** … **Free Mode Action** | Button |
| **Look Action** | Vector2, displacement per frame |
| **Look Rate Action** | Vector2, rate. Turns the Orbit and Free modes |
| **Look Direction Action** | Vector2, stick deflection. Looks around in the Onboard and Chase modes while deflected |
| **Zoom Action** | Axis |
| **Move Action** | Vector3 |
| **Look Back Action** | Button |

An empty field disables its control.

## Look and zoom sensitivity

The default camera bindings scale their values with processors:

- **Look**: `<Mouse>/delta` with Scale Vector 2 (0.1, 0.1).
- **Look Rate**: `<Gamepad>/rightStick` with Scale Vector 2 (36, 36).
- **Zoom**: `<Mouse>/scroll/y` with Scale 0.1.

Change those factors in your copy to change the sensitivity in every mode. The speeds of each mode are in [Camera modes](../camera/camera-modes.md).

## See also

- [Player input options](player-input.md)
- [Touch controls](touch-controls.md)
- [VehicleInput](../../components/vehicle-input.md)
- [VehicleCameraController](../../components/vehicle-camera-controller.md)
