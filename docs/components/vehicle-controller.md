# VehicleController

<!--
Brief
Type: component reference.
Summary: Groups: Wheels, Center of Mass, Vehicle Setup, Motor, Brakes, Vehicle Balance, Driving Aids, Advanced Settings (visual wheels, wheel contact, optimization and debug), Vehicle Controls. Section on the WheelCollider fields that matter and the two context menus.
Sources:
- `Assets/EVP6/Scripts/VehicleController.cs` and `Assets/EVP6/Scripts/Editor/VehicleControllerInspector.cs`.
- EVP 5 user guide (https://www.edy.es/dev/vehicle-physics/user-guide/), "Vehicle Controller" subsections and "Wheel Collider".
- Draft (evp-docs at commit `c217d99`) `docs/user-guide/getting-started.md`, "Vehicle components".
Visuals:
- Image: full Inspector, Advanced Settings open.
- Image: vehicle gizmo.
- Image: Wheels element expanded.
API: `VehicleController` public members the Inspector doesn't show; `Wheel`, `WheelData`, the `OnImpact` delegate; enums `CenterOfMassMode`, `BrakeMode`, `UpdateRate`, `PositionMode`.
Reuse:
- Draft "Vehicle components": merge into Component overview and this page. The groups listed already match the EVP 6 `[Header]`s; `VehicleStandardInput` → `VehicleInput`.
- EVP 5 user guide, "Vehicle Controller > Wheels": rewrite → Wheels.
- EVP 5 user guide, "Handling & Behavior": rewrite → Center of Mass, Vehicle Setup, Vehicle Balance. `AeroAppPointOffset` → `aeroBalance`; groups changed.
- EVP 5 user guide, "Motor": rewrite (light) → Motor, and Speed and acceleration. Keep the worked force/slip example after checking it against the source.
- EVP 5 user guide, "Brakes": rewrite (light) → Brakes, and Brakes and driving aids.
- EVP 5 user guide, "Driving Aids": rewrite → Driving Aids: TC, Brake Assist, Steering Limit, Steering Assist (no ABS/ESP).
- EVP 5 user guide, "Vehicle Controls": rewrite → Vehicle Controls, written by `VehicleInput`.
- EVP 5 user guide, "Visual wheels": rewrite → Advanced Settings. `wheelUpdateRate` adds Disabled; `wheelPositionMode`.
- EVP 5 user guide, "Optimization": merge into Advanced Settings (adds `disableSteerAngleCorrection`, `showCollisionGizmos`).
- EVP 5 user guide, "Wheel Collider": rewrite → "WheelCollider settings" on this page, and Create a vehicle (the context menu still exists).
Linked from:
- FAQ "How do I make wheels that don't spin?" (`wheelUpdateRate = Disabled`).
Redirects: `/components/vehicle/` → this page.
-->
