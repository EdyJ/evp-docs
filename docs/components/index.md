# Component overview

<!--
Brief
Type: component reference.
Summary: All components in a table: purpose, where it goes (vehicle, scene object, camera), required or optional. The 19 runtime components in `Assets/EVP6/Scripts` outside `Tools/` and `Editor/` have one page each; `SceneTools` is in `Tools/` and isn't documented.
Sources:
- EVP 5 user guide (https://www.edy.es/dev/vehicle-physics/user-guide/), "Component overview".
- Draft (evp-docs at commit `c217d99`) `docs/user-guide/getting-started.md`, "Vehicle components".
- AI Skill `evp-setup-and-overview` (`Assets/EVP6/Agents/Skills/evp-setup-and-overview/SKILL.md`), file map.
Visuals:
- Mermaid: components and their links. VehicleController core with add-ons; scene-level VehicleCameraController, VehicleManager, GroundMaterialManager.
Reuse:
- EVP 5 user guide, "Component overview": rewrite → this page. Renames; add `VehicleVisualEffects`, `CustomGravity`, `FollowHeading`, `RigidbodyImpulse`; `SceneTools` not documented.
- Draft "Vehicle components": merge into this page and VehicleController. The groups listed already match the EVP 6 `[Header]`s; `VehicleStandardInput` → `VehicleInput`.
- Draft `docs/components/vehicle.md`, `camera.md`, `ground-materials.md`, `other.md`: drop. Headings only, with EVP 5 names (View Config, Standard Input, Driver's view, Smooth Follow, Look At). Replaced by the Components tab.
- #55 comment, gap 1 (parameter meaning with units and effects, plus reference setups): → the Components tab.
Redirects: `/components/other/` → this page.
-->
