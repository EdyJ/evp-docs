# Grip and balance

Set how much the vehicle grips and which end slides first.

## Grip

**Tire friction** (0 – 3) is the friction coefficient of the tires. The force a tire can transmit is **Tire friction** × wheel load × ground grip, shared between accelerating, braking and turning. The shipped vehicles use 1, and 1.4 for the sports cars.

**Aerodynamic Downforce** (0 – 2) pushes the vehicle down with a force of **Aerodynamic Downforce** × speed² (N, speed in m/s) while it moves forward. The extra load gives more grip at speed, and compresses the suspension.

The ground grip comes from the ground material: see [Ground materials](../effects/ground-materials.md#surface-entries).

## Balance

The **Vehicle Balance** group distributes the parameters between the front and rear axles. The line below each parameter shows the result.

**Tire Friction**
:   0.3 – 0.7. Front and rear share of **Tire friction**. Above 0.5 the front grips more (more oversteer); below 0.5 the rear grips more (more understeer). 0.6 gives the front 120% and the rear 80%.

**Handling Bias**
:   0 – 1. Adds oversteer above 0.5 and understeer below 0.5, without changing the grip. The line below shows the amount: 0.55 is Oversteer +10%.

**Aerodynamics**
:   0 – 1. Where drag and downforce apply, from the rear axle (0) to the front axle (1). Toward the front, the front gets more of the downforce grip at speed.

**Drive Balance**
:   0 – 1. Drive force of the wheels marked **Drive**: 0 rear only, 0.5 full force at both ends, 1 front only.

**Brake Balance**
:   0 – 1. Brake force of the wheels marked **Brake**, with the same scale.

The tire load, and so the grip of each axle, also depends on the center of mass **Position**. Tune it together with the springs: see [Suspension and weight transfer](suspension.md).

## Steering

**Max Steer Angle**
:   0 – 89°. Maximum angle of the wheels marked **Steer**.

**Steering Limit**
:   Reduces the maximum steering angle as speed grows. Higher ratios limit more. The limit never goes below the angle at which the vehicle is sliding, so you can still counter-steer.

**Steering Assist**
:   Steers the wheels toward the direction of travel when the vehicle slides, by the given ratio. Helps to hold and recover slides.

## Symptoms and fixes

```mermaid
graph LR
  U["Doesn't turn in<br/>(understeer)"] --> U1["Handling Bias or Tire Friction balance above 0.5"]
  U --> U2["Max Steer Angle up"]
  U --> U3["Steering Limit ratio down"]
  HS["Understeer<br/>at high speed"] --> HS1["Aerodynamics balance toward the front"]
  HS --> U3
  O["Rear slides out<br/>(oversteer)"] --> O1["Handling Bias or Tire Friction balance below 0.5"]
  O --> O2["Traction Control on"]
  O --> O3["Drive Balance toward the front"]
  S["Slides everywhere"] --> S1["Tire friction up"]
  S --> S2["Aerodynamic Downforce up"]
```

| Symptom | Fixes |
|---|---|
| Doesn't turn in, slides wide (understeer) | Raise **Handling Bias** or the **Tire Friction** balance above 0.5. Raise **Max Steer Angle**. Lower the **Steering Limit** ratio, or turn it off |
| Hard to turn at high speed | Move the **Aerodynamics** balance toward the front, with **Aerodynamic Downforce** above 0. Lower the **Steering Limit** ratio |
| Rear slides out or spins under power | Lower **Handling Bias** or the **Tire Friction** balance below 0.5. Enable **Traction Control**. Move **Drive Balance** toward the front |
| Rear comes around when braking | Move **Brake Balance** toward the front. Enable **Brake Assist** |
| Slides everywhere | Raise **Tire friction**. Raise **Aerodynamic Downforce** for grip at speed |
| Twitchy at high speed with a keyboard | Enable **Steering Limit**. Lower the steer rates of `VehicleInput`: see [VehicleInput](../../components/vehicle-input.md#rates) |

For the driving aids, see [Brakes and driving aids](brakes-aids.md). For drifting, see [Drift](drift.md).
