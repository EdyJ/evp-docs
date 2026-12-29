# Drift

The `Sport Coupe Drift` prefab drifts out of the box: drive it in the demo scene `The City - Simple Scene - Drift`. To make another vehicle drift, apply the same changes.

## What makes it drift

`Sport Coupe Drift` (1000 kg) compared with `Sport Coupe` (1200 kg):

| Parameter | `Sport Coupe` | `Sport Coupe Drift` | Effect |
|---|---|---|---|
| Center of mass **Position** | 0.556 | 0.567 | Slightly toward the front |
| **Max Steer Angle** | 35° | 45° | Room to counter-steer in the slide |
| Drive wheels, **Drive Balance** | rear, 0.5 | all, 0.05 | Rear-biased all-wheel drive: the rear wheels get 5000 N and the front wheels 500 N |
| **Max Drive Force** | 8000 N | 5000 N | 5 N per kg of mass |
| **Max Drive Slip** | 9 m/s | 11 m/s | The key value for more or less drifting |
| **Drive Force To Max Slip** | 1000 N | 3000 N | The slide builds progressively with the throttle |
| **Handling Bias** | 0.5 | 0.553 | Oversteer +10% |
| **Traction Control** | on, 0.86 | off | Lets the rear wheels spin |
| **Steering Assist** | 0.5 | 0.7 | The key value for controlling the drift |
| **Tire friction** | 1.4 | 1 | Less grip |
| **Aerodynamic Downforce** | 1.5 | 0 | No extra grip at speed |
| **Anti-roll** | 0.1 | 0.5 | Less body roll |
| **Handbrake Mode** | Ratio, 1 | Slip, 2 m/s | The handbrake slides the rear without locking it |

For the full values, see [Reference setups](reference-setups.md#vehiclecontroller). The parameters are in the [Center of Mass](../../components/vehicle-controller.md#center-of-mass), [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup), [Motor](../../components/vehicle-controller.md#motor), [Brakes](../../components/vehicle-controller.md#brakes), [Vehicle Balance](../../components/vehicle-controller.md#vehicle-balance) and [Driving Aids](../../components/vehicle-controller.md#driving-aids) groups of `VehicleController`.

## Tune the drift

- **Max Drive Slip**: higher values give longer, wider drifts. Useful range: 11 – 13 m/s.
- **Steering Assist**: steers the wheels toward the direction of travel while sliding, so the drift needs only small corrections. Useful range: 0.6 – 0.8.
- **Max Steer Angle**: 45 – 50°.
- **Handling Bias**: slight oversteer, +5 to +10%.
- Center of mass **Position**: 0.55 – 0.6.
- Rear-wheel drive also works: **Drive** on the rear wheels only.

With a keyboard, the throttle and steering rates of `VehicleInput` set how fast the inputs build up in a drift: see [VehicleInput](../../components/vehicle-input.md#rates).
