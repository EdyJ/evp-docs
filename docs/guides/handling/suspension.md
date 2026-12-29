# Suspension and weight transfer

Set the ride height, stiffness and damping, and control how the body pitches and rolls. The suspension is set in each `WheelCollider`; the center of mass and **Anti-roll** in `VehicleController`.

## WheelCollider suspension

Set **Suspension Distance**, and **Spring** and **Damper** under **Suspension Spring**, in each `WheelCollider`: see [WheelCollider settings](../../components/vehicle-controller.md#wheelcollider-settings). The shipped vehicles use:

- **Suspension Distance**: 0.2 – 0.35 m.
- **Spring**: 14000 N/m (the soft `L200-Blue`) to 35000 N/m in the vehicles of 1000 – 1200 kg; 160000 – 240000 N/m in the `Bus`.
- **Damper**: about a tenth of the spring in the sports cars, except the soft rear of `Sport Coupe II` (1/18).

`VehicleController` overrides **Target Position** and the friction curves, and raises **Spring** at runtime to at least an even share of the vehicle's weight (mass × 9.81 ÷ number of wheels) divided by **Suspension Distance**.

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

- Raise **Anti-roll**, in [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup), up to 1 for a vehicle that corners flat. It acts on the sideways tire forces only: it doesn't reduce the pitch under braking or acceleration.
- Lower the center of mass **Height**, in [Center of Mass](../../components/vehicle-controller.md#center-of-mass). A higher center of mass rolls and pitches more.

## Weight transfer

Braking and accelerating move load between the axles, and the body pitches. The center of mass **Height**, in [Center of Mass](../../components/vehicle-controller.md#center-of-mass), the dampers and the springs control it.

### Nose dives or rear lifts when braking

- Lower the center of mass **Height**.
- Raise **Spring** and **Damper** of the front wheels.

### Rear bounces on launch

- Raise **Damper** of the rear wheels.
- Lower the center of mass **Height**.
- Enable **Traction Control**, in [Driving Aids](../../components/vehicle-controller.md#driving-aids), or raise **Drive Force To Max Slip**, in [Motor](../../components/vehicle-controller.md#motor), so wheelspin builds progressively: see [Speed and acceleration](speed-acceleration.md#wheelspin).

## Runtime changes

Changes to the mass, the center of mass and the suspension take effect immediately in Play mode. With **Disallow Runtime Changes** on, in [Optimization & Debug](../../components/vehicle-controller.md#optimization-and-debug) under **Advanced Settings**, they take effect only after disabling and enabling the component.
