# VehicleTelemetry

Shows on-screen debug data of a vehicle: speed, and per wheel the spin rate, input, suspension compression, load, slip and forces or ground material. Optionally draws the wheel forces as gizmos. Goes on the vehicle, or on any scene object with **Target** assigned.

The text box, at the top left of the Game view, shows:

- Speed in m/s, km/h and mph, and the angle between the velocity and the vehicle's forward direction.
- One line per wheel: spin rate in rpm, input, braking state and suspension compression, followed by the data of the [Data Mode](#datamode).
- Total suspension load (N), the equivalent weight (kg) and the rigidbody mass (kg).
- The simulated gear and rpm, when the vehicle has [VehicleAudio](vehicle-audio.md#simulatedgear).
- The damage levels and the repairing state, when the vehicle has [VehicleDamage](vehicle-damage.md#meshdamage).
- The [`debugText`](vehicle-controller.md#debugtext) of the vehicle, when it's not empty.

The wheel lines start with the wheel name and label their columns:

| Label | Data |
|---|---|
| `×` after the name | The wheel sleeps |
| `I` | Input of the wheel |
| `Br` | The wheel is braking |
| `C` | Suspension compression: 0 extended, 1 compressed |
| `F` | Load: N in `TireSlipAndForce`; relative to an even share of the weight in `GroundMaterial` |
| `Sx`, `Sy` | Sideways and forward tire slip, m/s |
| `Fx`, `Fy` | Sideways and forward tire force, N |
| `Slip` | Combined tire slip, m/s |
| `Grip`, `Drag` | Grip and drag of the ground material, followed by its physics material, or "no mat" for the entry without one |

!!! example "Image: VehicleTelemetry Inspector"

    The VehicleTelemetry Inspector with the font and the input actions assigned.

    `docs/img/components/vehicle-telemetry-inspector.png`

**Target** (`target`)
:   Vehicle to show. Empty: the `VehicleController` on the same GameObject, taken when the component is enabled.

**Data Mode** (`dataMode`)
:   Data of the wheel lines. See [`DataMode`](#datamode).

**Font** (`font`)
:   Font of the text. It must be a dynamic font: a font that isn't is replaced by the default GUI font, with a Console warning.

**Show** (`show`)
:   Shows the text box.

**Gizmos** (`gizmos`)
:   Draws, per grounded wheel, the suspension load (white, magenta at full compression), the wheel position, the application point of the tire forces, the tire force (green) and the tire slip (cyan), plus the center of mass. Visible in the Scene view, and in the Game view with Gizmos enabled.

**Gizmos At Physics Pos** (`gizmosAtPhysicsPos`)
:   Draws the gizmos at the wheel contacts of the last physics step. Otherwise, at the ground point below each wheel's current position.

## Input Actions

Each field is an `InputActionReference`. The actions are enabled when the component is enabled. An empty action does nothing.

**Toggle Action** (`toggleAction`)
:   Button. Toggles **Show**.

**Next Mode Action** (`nextModeAction`)
:   Button. Switches to the next **Data Mode**. On a frame where it fires, **Toggle Action** is ignored.

While any action field is empty, the Inspector shows an Info message with an **Assign default actions** button. The button fills only the empty fields, with `Tools/Toggle Telemetry` and `Tools/Next Telemetry Mode` of `Assets/EVP6/Settings/EVP Input Actions.inputactions`.

The default bindings are listed in [Demo scenes and controls](../get-started/demo-scenes.md#tools).

## Guides

- [Tuning basics](../guides/handling/tuning-basics.md)
- [Several vehicles](../get-started/multiple-vehicles.md)

## API

`DataMode` { #datamode }
:   Enum. Values of **Data Mode**:

    - `TireSlipAndForce`: per wheel, the load (N), the tire slip `Sx` / `Sy` (m/s) and the tire forces `Fx` / `Fy` (N).
    - `GroundMaterial`: per wheel, the load ratio, the combined tire slip (m/s), and the grip, drag and physics material of the ground material under the wheel.
