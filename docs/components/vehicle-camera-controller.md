# VehicleCameraController

<!--
Brief
Type: component reference.
Summary: Target, mode, vehicle defaults, zoom, movement, look around, collisions, per-mode settings, input actions.
Sources:
- `Assets/EVP6/Scripts/VehicleCameraController.cs` and `Assets/EVP6/Scripts/Editor/VehicleCameraControllerInspector.cs`.
Visuals:
- Image: Inspector.
- Mermaid: modes and the actions that switch them.
API: `VehicleCameraController` public members the Inspector doesn't show; enum `Mode`; `CameraContext`; `CameraMode` and the five modes `CameraOnboard`, `CameraChase`, `CameraOrbit`, `CameraSpectator`, `CameraFree`. Other types in the source: `CameraLookAround`; nested `Zoom`, `Movement`, `LookAround`.
Reuse:
- Draft (evp-docs at commit `c217d99`) `docs/user-guide/getting-started.md`, "Camera": merge into this page and Camera modes. `VehicleViewConfig` → `VehicleCameraSetup`; verify the "Camera in a child GameObject for VR" note.
Redirects: `/components/camera/` → this page.
-->
