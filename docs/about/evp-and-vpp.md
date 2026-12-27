---
hide:
  - toc
---

# EVP and VPP

Edy's Vehicle Physics (EVP) and [Vehicle Physics Pro](https://vehiclephysics.com) (VPP) are separate products by the same author.

| | EVP | VPP |
|---|---|---|
| Purpose | Gameplay vehicles: fun and realistic behavior with little setup | Realistic vehicle simulation |
| Configuration | Gameplay parameters that control the handling directly: top speed, drive force, tire friction, balance | Real-world parameters for every part of the vehicle |
| Drivetrain | Not simulated. Gears and rpm exist only in the engine sound | Engine, clutch, gearbox, differentials and the rest of the drivetrain |
| Suspension | Unity's `WheelCollider`; anti-roll and handling bias move the points where tire forces are applied | Realistic suspension geometry |
| Distribution | Unity Asset Store, full C# source | See [vehiclephysics.com](https://vehiclephysics.com) |

## Which one to use

- **EVP:** arcade and semi-realistic driving, games with many vehicles, quick results.
- **VPP:** strictly realistic physics, real-world vehicle specifications, complex suspension geometry.

EVP doesn't simulate soft bodies.

## Using both

- Both packages can coexist in the same project.
- Their components are not interchangeable: an EVP vehicle uses only EVP components, and a VPP vehicle only VPP components.
