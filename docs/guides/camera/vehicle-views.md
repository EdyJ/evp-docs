# Per-vehicle views

<!--
Brief
Type: how-to.
Summary: `VehicleCameraSetup`: onboard and rear views, focus point, per-vehicle distances; VR rig under the onboard view (untested).
Sources:
- AI Skill `evp-configure-camera` (`Assets/EVP6/Agents/Skills/evp-configure-camera/SKILL.md`), workflow "Per-vehicle views and distances".
- Draft (evp-docs at commit `c217d99`) `docs/user-guide/getting-started.md`, "Camera".
- #55 comment, community finding 26 (camera views / VR).
Visuals:
- Mermaid: which settings the camera takes from `vehicleDefaults` vs a vehicle's `VehicleCameraSetup`.
- Image: onboard view transform in the vehicle hierarchy.
Reuse:
- Draft `docs/faq.md`, "How to configure the driver's first person view" (Rigidbody + ConfigurableJoint): rewrite → this page, as an optional "head motion" section, only if it still works with `VehicleCameraSetup.onboardView`; the joint image isn't in the draft. Otherwise drop.
- Community finding 26, camera views / VR: rewrite → Camera modes, this page; FAQ "Can I use EVP with VR?".
Linked from:
- FAQ "Can I use EVP with VR?"
-->
