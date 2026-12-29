# Reference setups

The seven vehicle prefabs in `Assets/EVP6/Prefabs/Vehicles` are tested starting points. Pick the closest one, copy its values, and tune from there: see [Tuning basics](tuning-basics.md).

| Vehicle | Good for |
|---|---|
| `Sport Coupe` | Grippy rear-wheel-drive sports car with all driving aids. Fast road cars and arcade setups |
| `Sport Coupe II` | Lighter, livelier sports car: center of mass forward, soft rear springs, slight oversteer |
| `Sport Coupe Drift` | Drifting: see [Drift](drift.md) |
| `L200-Blue` | Soft, slow all-wheel-drive pickup without traction control or brake assist. Off-road |
| `L200-Red` | Stiff all-wheel-drive pickup with high drag: gentle acceleration and moderate top speed |
| `L200-Green-AI` | `L200-Red` with more front grip, driven by `VehicleRandomInput` |
| `Bus` | Heavy vehicle, 13500 kg |

## Copy a setup

1. Set the values of the tables below in your vehicle's `VehicleController` and `WheelCollider`s. Keep your own [Wheels](../../components/vehicle-controller.md#wheels) list and [Center of Mass](../../components/vehicle-controller.md#center-of-mass), which belong to your model.
2. The forces are sized for the mass of the source vehicle. Set your **Mass** to the source's, or scale **Max Drive Force** and **Max Brake Force**, in [Motor](../../components/vehicle-controller.md#motor) and [Brakes](../../components/vehicle-controller.md#brakes), by the ratio of the masses.
3. **Max Drive Force** is per drive wheel. Converting between two-wheel and all-wheel drive changes the total force: scale it by the ratio of drive wheels.

Copying the whole component with **Copy Component** and **Paste Component Values** also overwrites the **Wheels** list and the center of mass.

## VehicleController

In the order of the Inspector, through the groups [Center of Mass](../../components/vehicle-controller.md#center-of-mass), [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup), [Motor](../../components/vehicle-controller.md#motor), [Brakes](../../components/vehicle-controller.md#brakes), [Vehicle Balance](../../components/vehicle-controller.md#vehicle-balance) and [Driving Aids](../../components/vehicle-controller.md#driving-aids).

| Parameter | `Sport Coupe` | `Sport Coupe II` | `Sport Coupe Drift` | `L200-Blue` | `L200-Red` | `L200-Green-AI` | `Bus` |
|---|---|---|---|---|---|---|---|
| Rigidbody **Mass** (kg) | 1200 | 1000 | 1000 | 1000 | 1000 | 1000 | 13500 |
| **Position** | 0.556 | 0.7 | 0.567 | 0.501 | 0.569 | 0.569 | 0.393 |
| **Height** (m) | -0.03 | 0 | 0 | 0.184 | -0.116 | -0.116 | 0.54 |
| **Max Speed Forward** (m/s) | 80 | 80 | 60 | 25 | 40 | 40 | 60 |
| **Max Speed Reverse** (m/s) | 16 | 16 | 16 | 12 | 14 | 14 | 10 |
| **Tire friction** | 1.4 | 1.4 | 1 | 1 | 1 | 1 | 1 |
| **Anti-roll** | 0.1 | 0.5 | 0.5 | 0.4 | 0.3 | 0.3 | 0.3 |
| **Max Steer Angle** (°) | 35 | 35 | 45 | 35 | 35 | 35 | 50 |
| **Aerodynamic Drag** | 0.2 | 0.2 | 0 | 0 | 2 | 2 | 1 |
| **Aerodynamic Downforce** | 1.5 | 1.5 | 0 | 1 | 0.1 | 0.1 | 0 |
| **Max Drive Force** (N) | 8000 | 6000 | 5000 | 3000 | 1000 | 1000 | 23000 |
| **Max Drive Slip** (m/s) | 9 | 9 | 11 | 5 | 4 | 4 | 4 |
| **Drive Force To Max Slip** (N) | 1000 | 3000 | 3000 | 1000 | 500 | 500 | 1000 |
| **Force Curve Shape** | 0.4 | 0.42 | 0.3 | 0.6 | 0.8 | 0.8 | 0.2 |
| **Max Brake Force** (N) | 6000 | 3000 | 5000 | 3000 | 3000 | 3000 | 25000 |
| **Brake Mode** | Slip | Slip | Slip | Ratio | Ratio | Ratio | Slip |
| **Max Brake Slip** (m/s) or **Max Brake Ratio** | 2 | 2 | 2 | 1 | 1 | 1 | 2 |
| **Handbrake Mode** | Ratio | Ratio | Slip | Slip | Slip | Slip | Slip |
| **Max Handbrake Slip** (m/s) or **Max Handbrake Ratio** | 1 | 1 | 2 | 3 | 4 | 4 | 10 |
| **Drive Balance** | 0.5 | 0.5 | 0.05 | 0.5 | 0.5 | 0.5 | 0.5 |
| **Brake Balance** | 0.7 | 0.9 | 0.5 | 0.8 | 0.7 | 0.7 | 0.5 |
| **Tire Friction** balance | 0.52 | 0.5 | 0.5 | 0.525 | 0.5 | 0.58 | 0.5 |
| **Aerodynamics** balance | 0.3 | 0.5 | 0.5 | 0.3 | 0.5 | 0.3 | 0.3 |
| **Handling Bias** | 0.5 | 0.53 | 0.553 | 0.585 | 0.5 | 0.5 | 0.5 |
| **Traction Control** | 0.86 | 0.7 | off | off | 0.8 | 0.8 | 0.9 |
| **Brake Assist** | 0.9 | 0.9 | 0.8 | off | 1 | 1 | 0.9 |
| **Steering Limit** | 0.6 | 0.6 | 0.6 | 0.5 | 0.8 | 0.8 | 1 |
| **Steering Assist** | 0.5 | 0.5 | 0.7 | 0.5 | 0.5 | 0.5 | 0.5 |

- Every vehicle uses the Parametric center of mass, **Rolling resistance** 0.05 and **Brake Force To Max Slip** 1000 N. The **Advanced Settings** are at their defaults.
- The brake rows show the limit of the selected mode: the slip in m/s for Slip, the ratio for Ratio.
- The driving aid rows show the ratio of the enabled aids.

## Wheels and suspension

Every `WheelCollider` has **Mass** 20 and **Force App Point Distance** 0. Every wheel has **Brake** on, the front wheels **Steer**, and the rear wheels **Handbrake**: see [Wheels](../../components/vehicle-controller.md#wheels) and [WheelCollider settings](../../components/vehicle-controller.md#wheelcollider-settings).

| Vehicle | Drive wheels | Radius (m) | Suspension Distance (m) | Front Spring / Damper | Rear Spring / Damper |
|---|---|---|---|---|---|
| `Sport Coupe` | rear | 0.339 | 0.2 | 34000 / 3000 | 29000 / 2558 |
| `Sport Coupe II` | rear | 0.339 | 0.2 | 35000 / 3500 | 18000 / 1000 |
| `Sport Coupe Drift` | all | 0.339 | 0.2 | 30000 / 3000 | 30000 / 3000 |
| `L200-Blue` | all | 0.375 | 0.3 | 14000 / 1000 | 14000 / 1000 |
| `L200-Red` | all | 0.377 | 0.3 | 35000 / 1500 | 35000 / 1500 |
| `L200-Green-AI` | all | 0.377 | 0.3 | 35000 / 1500 | 35000 / 1500 |
| `Bus` | rear | 0.487 | 0.35 | 160000 / 12000 | 240000 / 18000 |

Springs in N/m and dampers in N·s/m, per wheel.
