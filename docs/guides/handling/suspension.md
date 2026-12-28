# Suspension and weight transfer

Set the ride height, stiffness and damping, and control how the body pitches and rolls. The suspension is set in each `WheelCollider`; the center of mass and **Anti-roll** in `VehicleController`.

## WheelCollider suspension

Set per wheel:

**Suspension Distance**
:   m. Total suspension travel. 0.2 – 0.35 m in the shipped vehicles.

**Spring**
:   N/m, under **Suspension Spring**. Stiffness. 14000 (soft pickup) – 35000 N/m in the shipped vehicles of 1000 – 1200 kg; 160000 – 240000 N/m in the bus.

**Damper**
:   N·s/m, under **Suspension Spring**. Damps the oscillation. The shipped sports cars use about a tenth of the spring.

`VehicleController` overrides **Target Position** and the friction curves, and raises **Spring** at runtime to at least the weight on the wheel divided by **Suspension Distance**.

!!! example "Image: WheelCollider suspension"

    The WheelCollider Inspector of a Sport Coupe front wheel, with Suspension Distance and the Suspension Spring fields highlighted.

    `docs/img/guides/wheel-collider-suspension.png`

## Ride height and stiffness

1. Ride height: move the `WheelCollider` objects down to raise the body, up to lower it.
2. Stiffer, less body motion: raise **Spring**.
3. Bouncy, doesn't settle after a bump: raise **Damper**.
4. Sinks to the bump stops: raise **Spring** or **Suspension Distance**.

At rest in Play mode, the telemetry compression `C` of each wheel sits around the middle of its range: see [Tuning basics](tuning-basics.md#telemetry).

## Body roll and rollover

- **Anti-roll** (0 – 1) reduces the body roll in corners and the tendency to roll over. At 1 the vehicle corners flat. It acts on the sideways tire forces only: it doesn't reduce the pitch under braking or acceleration.
- Lower the center of mass **Height** in `VehicleController`. A higher center of mass rolls and pitches more.

## Weight transfer

Braking and accelerating move load between the axles, and the body pitches. The center of mass **Height**, the dampers and the springs control it.

### Nose dives or rear lifts when braking

- Lower the center of mass **Height**.
- Raise **Spring** and **Damper** of the front wheels.

### Rear bounces on launch

- Raise **Damper** of the rear wheels.
- Lower the center of mass **Height**.
- Enable **Traction Control**, or raise **Drive Force To Max Slip** so wheelspin builds progressively: see [Speed and acceleration](speed-acceleration.md#wheelspin).

## Runtime changes

Changes to the mass, the center of mass and the suspension take effect immediately in Play mode. With **Disallow Runtime Changes** on, under **Advanced Settings** of `VehicleController`, they take effect only after disabling and enabling the component.
