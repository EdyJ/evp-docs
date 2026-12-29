# Demo scenes and controls

Open a scene in `Assets/EVP6/Scenes` and enter Play mode.

## Scenes

| Scene | Contents |
|---|---|
| `The City - Simple Scene` | The minimal working setup: the `L200-Red` pickup, the city, the `Camera Controller`, the ground materials and the telemetry. |
| `The City - Simple Scene - Drift` | The same setup with the `Sport Coupe Drift`. |
| `The City - Multiple vehicles` | Six vehicles with very different specifications and handling, and a pickup that drives itself at random. <kbd>Tab</kbd> or <kbd>Page Up</kbd> / <kbd>Page Down</kbd> switch between them. |

Any of these vehicles is a starting point to configure yours.

!!! example "Image: The City - Simple Scene"

    Game view of The City - Simple Scene in Play mode: the red pickup in a street, seen from the chase camera.

    `docs/img/get-started/demo-simple-scene.png`

!!! example "Image: The City - Simple Scene - Drift"

    Game view of The City - Simple Scene - Drift in Play mode: the drift coupe sliding sideways, with tire smoke and marks.

    `docs/img/get-started/demo-drift-scene.png`

!!! example "Image: The City - Multiple vehicles"

    Game view of The City - Multiple vehicles in Play mode, with several of the vehicles in view and the telemetry shown.

    `docs/img/get-started/demo-multiple-vehicles.png`

## Controls

Default bindings of `Assets/EVP6/Settings/EVP Input Actions.inputactions`. To change them, see [Bindings, gamepads and steering wheels](../guides/input/bindings.md).

### Vehicle

| Action | Keyboard | Gamepad |
|---|---|---|
| Steer | <kbd>A</kbd> / <kbd>D</kbd>, <kbd>←</kbd> / <kbd>→</kbd> | Left stick |
| Throttle | <kbd>W</kbd>, <kbd>↑</kbd> | Right trigger |
| Brake, reverse when stopped | <kbd>S</kbd>, <kbd>↓</kbd> | Left trigger |
| Handbrake | <kbd>Space</kbd> | Button South (A / Cross) |
| Reverse (hold, with Throttle) | <kbd>Ctrl</kbd> | Button East (B / Circle) |
| Reset the vehicle after a rollover | <kbd>Enter</kbd> | Start |
| Repair the vehicle damage | <kbd>R</kbd> | Select |
| Nitro (vehicles with `VehicleNitro`) | <kbd>N</kbd> | Button West (X / Square) |

### Camera

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Next camera mode | <kbd>C</kbd> | Button North (Y / Triangle) |
| Onboard, Chase, Orbit, Spectator, Free modes | <kbd>F1</kbd>, <kbd>F2</kbd>, <kbd>F3</kbd>, <kbd>F4</kbd>, <kbd>F5</kbd> | |
| Look | Mouse | Right stick |
| Look back (Onboard and Chase modes) | <kbd>V</kbd> | Right stick press |
| Zoom (Orbit, Spectator and Free modes) | Mouse wheel | |
| Move forward / backward (Spectator and Free modes) | Numpad <kbd>8</kbd> / <kbd>2</kbd> or <kbd>5</kbd> | |
| Move left / right (Spectator and Free modes) | Numpad <kbd>4</kbd> / <kbd>6</kbd> | |
| Move up / down (Spectator and Free modes) | Numpad <kbd>9</kbd> / <kbd>3</kbd> | |

The modes are described in [Camera modes](../guides/camera/camera-modes.md).

### Tools

| Action | Keyboard | Gamepad |
|---|---|---|
| Pause the vehicles | <kbd>P</kbd> | |
| Show / hide the telemetry | <kbd>Y</kbd> | |
| Next telemetry mode | <kbd>Shift</kbd> + <kbd>Y</kbd> | |
| Previous vehicle (Multiple vehicles scene) | <kbd>Page Up</kbd> | Left shoulder |
| Next vehicle (Multiple vehicles scene) | <kbd>Page Down</kbd>, <kbd>Tab</kbd> | Right shoulder |
| Throw the gray stone, for load tests (Multiple vehicles scene) | <kbd>E</kbd> | |
| Slow motion (Multiple vehicles scene) | <kbd>T</kbd> | |
| Restart the scene (Multiple vehicles scene) | <kbd>Esc</kbd> | |

## Next steps

- [Add a vehicle to a scene](add-vehicle.md)
- [Several vehicles](multiple-vehicles.md)
