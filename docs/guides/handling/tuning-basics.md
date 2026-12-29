# Tuning basics

The handling of a vehicle comes from the `VehicleController` parameters, the **Mass** of its `Rigidbody` and the suspension of its `WheelCollider`s. There are no best settings: start from the closest shipped vehicle and adjust it while driving.

## Workflow

1. Pick the shipped vehicle closest to the feel you want: see [Reference setups](reference-setups.md).
2. Work on a copy or a Prefab Variant outside `Assets/EVP6`. A package update overwrites the package prefabs.
3. Enter Play mode, drive, and change the values in the Inspector. Changes take effect immediately.
4. Change one parameter at a time, and watch the result in the telemetry.
5. Note the values before leaving Play mode: Unity discards Play mode changes. Apply them in Edit mode.

## Telemetry

Add a `VehicleTelemetry` component to the vehicle, or to a scene object with the vehicle in **Target**. The demo scenes include one. <kbd>Y</kbd> shows or hides it; <kbd>Shift</kbd>+<kbd>Y</kbd> switches the mode between tire slip and force, and ground material.

The readout shows the speed, then one line per wheel with its rpm, input, suspension compression, load, and the slip and forces or the ground material. Its columns are listed at the top of [VehicleTelemetry](../../components/vehicle-telemetry.md).

!!! example "Image: Telemetry overlay"

    The telemetry overlay over the Game view, in both modes side by side: tire slip and force, and ground material.

    `docs/img/guides/telemetry-modes.png`

The [VehicleTelemetry](../../components/vehicle-telemetry.md) settings also draw the wheel forces as gizmos.

## Which parameters affect each aspect

Most parameters affect several aspects. The main ones:

| Aspect | Parameters |
|---|---|
| Top speed | **Max Speed Forward**, **Aerodynamic Drag**, ground drag |
| Acceleration | **Max Drive Force**, **Force Curve Shape**, **Mass**, **Tire friction** (grip to transmit the force), **Traction Control**, **Aerodynamic Drag**, ground drag |
| Steering | **Max Steer Angle**, **Steering Limit** (less angle at speed), **Steering Assist** (counter-steers in slides), **Handling Bias** |
| Wheelspin, power slides, drift | **Max Drive Force**, **Max Drive Slip**, **Drive Force To Max Slip**, **Drive Balance**, **Tire friction**, **Traction Control** off or low |
| Braking power | **Max Brake Force**, **Tire friction**, **Brake Balance**, **Brake Assist** |
| Wheel lock under braking | **Brake Mode** with **Max Brake Slip** or **Max Brake Ratio**, **Brake Force To Max Slip**, **Brake Balance**, **Brake Assist** off or low |
| Understeer and oversteer | The **Vehicle Balance** group, center of mass **Position**, driving aids, **Anti-roll**, **Max Drive Slip**, **Drive Force To Max Slip** |
| Body roll and rollover | **Anti-roll**, center of mass **Height**, springs |
| Pitch on braking and launch | Center of mass **Height**, dampers, springs |
| Coasting to a stop | **Rolling resistance**, ground drag, **Aerodynamic Drag** (small effect) |

The `VehicleController` groups that hold them: [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup), [Motor](../../components/vehicle-controller.md#motor), [Brakes](../../components/vehicle-controller.md#brakes), [Vehicle Balance](../../components/vehicle-controller.md#vehicle-balance), [Driving Aids](../../components/vehicle-controller.md#driving-aids) and [Center of Mass](../../components/vehicle-controller.md#center-of-mass). Springs and dampers are in the [WheelCollider settings](../../components/vehicle-controller.md#wheelcollider-settings).

Ground drag is the **Drag** of the ground material, or **Default Ground Drag** of `VehicleController` on surfaces without one: see [Ground materials](../effects/ground-materials.md#surface-entries).

## Symptoms

| Symptom | Guide |
|---|---|
| Doesn't reach the expected top speed | [Speed and acceleration](speed-acceleration.md) |
| Drive wheels spin without accelerating | [Speed and acceleration](speed-acceleration.md) |
| Doesn't turn in, slides wide (understeer) | [Grip and balance](grip-balance.md) |
| Rear slides out, spins (oversteer) | [Grip and balance](grip-balance.md) |
| Slides everywhere | [Grip and balance](grip-balance.md) |
| Wheels lock, or handbrake doesn't lock | [Brakes and driving aids](brakes-aids.md) |
| Nose dives or rear lifts when braking | [Suspension and weight transfer](suspension.md) |
| Rear bounces on launch | [Suspension and weight transfer](suspension.md) |
| Rolls over in corners | [Suspension and weight transfer](suspension.md) |

## Arcade setups

For quick turns with little sliding, start from `Sport Coupe`: **Tire friction** 1.4, **Aerodynamic Downforce** 1.5, and all four [driving aids](../../components/vehicle-controller.md#driving-aids) on. Then, in [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup) and [Motor](../../components/vehicle-controller.md#motor):

- Raise **Tire friction**, up to 3, for more grip.
- Raise **Anti-roll** to keep the body flat in corners. 1 removes the body roll.
- Raise **Force Curve Shape** above 0.5 to keep the drive force up to high speed.
- Raise **Max Speed Forward** and lower **Aerodynamic Drag** for a higher top speed.

## Matching a real car

EVP parameters describe the vehicle's behavior, not real-world specifications. You can reproduce the feel of a real car, not simulate it accurately.

!!! tip "Real-world specifications"

    To simulate a car from its real specifications (engine, gearbox, tires, differentials), see [Vehicle Physics Pro](https://vehiclephysics.com). It simulates the actual behavior of a vehicle from its realistic setup.

Start from the most similar shipped vehicle, then:

Suspension and center of mass height
:   Stiffer suspension, shorter **Suspension Distance** and a lower center of mass for sports cars. Softer suspension, longer travel and a higher center of mass for family cars and pickups. See [WheelCollider settings](../../components/vehicle-controller.md#wheelcollider-settings).

Drive force and curve
:   In [Motor](../../components/vehicle-controller.md#motor): more **Max Drive Force** for quick sports cars, less for regular street cars. A low **Force Curve Shape** for a realistic feel, a high one for arcade: the Sport Coupe vehicles use 0.3 to 0.42, the L200 vehicles 0.6 to 0.8.

Top speed
:   **Max Speed Forward** and **Aerodynamic Drag**, in [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup), together set the top speed on a flat road.

Vehicle Balance
:   [Vehicle Balance](../../components/vehicle-controller.md#vehicle-balance) distributes the parameters between the front and rear wheels. Use it to compensate or enforce behaviors, for example a rear **Brake Balance** for oversteer under braking.

Center of mass position
:   **Position** in [Center of Mass](../../components/vehicle-controller.md#center-of-mass) has a great influence on the handling. Match the springs to the weight distribution: stiffer springs on the axle that carries more weight.
