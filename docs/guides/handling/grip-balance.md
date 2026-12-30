# Grip and balance

Set how much the vehicle grips and which end slides first.

## Grip

**Tire friction**, in [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup), sets the force a tire can transmit: **Tire friction** × wheel load × ground grip, shared between accelerating, braking and turning. The shipped vehicles use 1, and 1.4 for `Sport Coupe` and `Sport Coupe II`.

**Aerodynamic Downforce**, in the same group, pushes the vehicle down with a force of **Aerodynamic Downforce** × speed × forward speed (N, m/s), while at least one wheel touches the ground. The extra load gives more grip at speed, and compresses the suspension. In reverse it lifts the vehicle.

The ground grip comes from the ground material: see [Ground materials](../effects/ground-materials.md#surface-entries).

## Balance

The [Vehicle Balance](../../components/vehicle-controller.md#vehicle-balance) group distributes the parameters between the front and rear axles. The line below each parameter shows the result.

- More oversteer: raise **Tire Friction** or **Handling Bias** above 0.5. **Handling Bias** doesn't change the grip.
- More understeer: lower them below 0.5.
- More front grip at speed: move **Aerodynamics** toward the front.
- Drive and brake force at each end: **Drive Balance** and **Brake Balance**.

The tire load, and so the grip of each axle, also depends on the center of mass **Position**, in [Center of Mass](../../components/vehicle-controller.md#center-of-mass). Tune it together with the springs: see [Suspension and weight transfer](suspension.md).

## Steering

**Max Steer Angle**, in [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup), sets the angle of the wheels marked **Steer**. The shipped vehicles use 35, the `Sport Coupe Drift` 45 and the `Bus` 50.

**Steering Limit** and **Steering Assist** are driving aids: see [Driving Aids](../../components/vehicle-controller.md#driving-aids).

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
