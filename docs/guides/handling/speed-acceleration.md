# Speed and acceleration

Set the top speed and how hard the vehicle accelerates, in the `VehicleController` parameters of the [Motor](../../components/vehicle-controller.md#motor) and [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup) groups.

## How the drive force works

- Each wheel with **Drive** receives up to **Max Drive Force** (N), in [Motor](../../components/vehicle-controller.md#motor), at full throttle, split between front and rear by **Drive Balance**, in [Vehicle Balance](../../components/vehicle-controller.md#vehicle-balance).
- The force decreases with speed following **Force Curve Shape**, and reaches zero at **Max Speed Forward** (m/s), in [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup). Above that speed it opposes the motion. **Max Speed Reverse** does the same in reverse.
- The tires transmit up to their grip: **Tire friction** × wheel load × ground grip. Above that, the wheel spins.

The graph below **Force Curve Shape** plots the force per drive wheel (green) over speed, up to **Max Speed Forward** (dashed line). The tooltip of **Max Speed Forward** shows its value in km/h and mph.

!!! example "Image: Motor parameters and force graph"

    The VehicleController Inspector of Sport Coupe, from Max Drive Force to the force curve graph below Force Curve Shape.

    `docs/img/guides/motor-force-graph.png`

## Acceleration

At full throttle, with **Drive Balance** at 0.5:

```text
drive force = drive wheels × Max Drive Force × curve(speed)
acceleration ≈ drive force ÷ Mass
```

- **Max Drive Force**, in [Motor](../../components/vehicle-controller.md#motor): N per drive wheel. More wheels with **Drive** multiply the total force: lower it when converting to all-wheel drive.
- curve(speed): 1 at rest, 0 at **Max Speed Forward**. **Force Curve Shape** (0.0001 – 0.9999) is its value at half **Max Speed Forward**:
    - 0.5: the force falls linearly.
    - Below 0.5: it falls early, as in realistic vehicles.
    - Above 0.5: it holds up to near the top speed, for arcade-style acceleration.
- **Mass**: a heavier vehicle accelerates, brakes and turns more slowly with the same forces.
- Grip, with **Tire friction** in [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup): each drive wheel transmits up to **Tire friction** × wheel load × ground grip. Above that, it spins: see [Wheelspin](#wheelspin).

Example, `L200-Red` from rest: 4 drive wheels × 1000 N ÷ 1000 kg = 4 m/s². Each wheel carries about 2450 N, so **Tire friction** 1 transmits the full 1000 N.

## Top speed

The vehicle stops accelerating where the drive force equals the resistance, below **Max Speed Forward**:

```text
drive force = Aerodynamic Drag × speed² + ground drag + rolling resistance
```

- **Max Speed Forward**: m/s. km/h ÷ 3.6, mph ÷ 2.237.
- **Aerodynamic Drag**: N per (m/s)².
- Ground drag: the **Drag** of the ground material, or **Default Ground Drag** on surfaces without one. It grows with **Tire friction**, the ground grip, the wheel load and the square of the speed: see [Ground materials](../effects/ground-materials.md#surface-entries).
- Rolling resistance: the wheels without **Drive** keep braking at full throttle, with **Rolling resistance** × their **Max Brake Force** after **Brake Balance** ([Brakes](../../components/vehicle-controller.md#brakes), [Vehicle Balance](../../components/vehicle-controller.md#vehicle-balance)). Each front wheel of the `Sport Coupe` brakes with 0.05 × 6000 = 300 N. With all wheels driven, there is none.

To set the top speed:

1. Set **Max Speed Forward** somewhat above the target speed.
2. Adjust **Aerodynamic Drag** to settle the real top speed.

Example, `L200-Red` on a flat road without ground drag, all four wheels driven: 4 × 1000 N, **Force Curve Shape** 0.8, **Max Speed Forward** 40 m/s, **Aerodynamic Drag** 2.

```mermaid
---
config:
  themeVariables:
    xyChart:
      backgroundColor: "transparent"
      plotColorPalette: "#43a047, #e53935"
      titleColor: "#888888"
      xAxisLabelColor: "#888888"
      xAxisTitleColor: "#888888"
      xAxisTickColor: "#888888"
      xAxisLineColor: "#888888"
      yAxisLabelColor: "#888888"
      yAxisTitleColor: "#888888"
      yAxisTickColor: "#888888"
      yAxisLineColor: "#888888"
      legendTextColor: "#888888"
  xyChart:
    height: 360
---
xychart
  x-axis "Speed (m/s)" 0 --> 40
  y-axis "Force (N)" 0 --> 4000
  line "Drive force" [4000, 3999, 3996, 3990, 3981, 3968, 3951, 3930, 3905, 3875, 3840, 3800, 3756, 3706, 3651, 3590, 3523, 3451, 3374, 3290, 3200, 3104, 3002, 2893, 2778, 2657, 2529, 2394, 2253, 2104, 1949, 1787, 1617, 1441, 1257, 1066, 868, 662, 449, 228, 0]
  line "Aerodynamic drag" [0, 2, 8, 18, 32, 50, 72, 98, 128, 162, 200, 242, 288, 338, 392, 450, 512, 578, 648, 722, 800, 882, 968, 1058, 1152, 1250, 1352, 1458, 1568, 1682, 1800, 1922, 2048, 2178, 2312, 2450, 2592, 2738, 2888, 3042, 3200]
```

The forces meet at about 30 m/s (108 km/h), the top speed. High drag keeps the top speed below √(drive force at rest ÷ **Aerodynamic Drag**), whatever **Max Speed Forward** is: 44.7 m/s here. With **Max Speed Forward** 60 m/s this vehicle reaches about 37 m/s, and with 80 m/s, 40 m/s.

## Wheelspin

When the drive force exceeds the force the tire transmits, the wheel slips over the ground:

```text
slip = Max Drive Slip × (drive force − tire force) ÷ Drive Force To Max Slip
```

up to **Max Drive Slip**. Both parameters are in [Motor](../../components/vehicle-controller.md#motor).

- **Max Drive Slip**: m/s. A slipping wheel loses sideways grip: high values allow burnouts and power slides. **Traction Control**, in [Driving Aids](../../components/vehicle-controller.md#driving-aids), reduces it.
- **Drive Force To Max Slip**: N. Higher values make wheelspin build more progressively.

Example: **Max Drive Force** 3000 N, tire grip 2500 N, **Drive Force To Max Slip** 1000 N, **Max Drive Slip** 5 m/s.

- Excess force: 3000 − 2500 = 500 N.
- Slip: 5 × 500 ÷ 1000 = 2.5 m/s.

If more **Max Drive Force** only spins the wheels, raise **Tire friction**, enable **Traction Control**, or drive more wheels: see [Grip and balance](grip-balance.md) and [Brakes and driving aids](brakes-aids.md).
