# Ground materials

<!--
Brief
Type: how-to.
Summary: One `GroundMaterialManager` per scene maps each `PhysicsMaterial` to grip, drag, surface type, marks and particles; unmapped colliders use the controller defaults.
Sources:
- AI Skill `evp-effects-and-surfaces` (`Assets/EVP6/Agents/Skills/evp-effects-and-surfaces/SKILL.md`), workflow "Define surfaces".
- Draft (evp-docs at commit `c217d99`) `docs/user-guide/getting-started.md`, "Ground Materials".
- #55 comment, community finding 32 (tire marks not showing); How-to candidates, "Ground materials, tire marks and smoke per surface"; gap 6 (ground materials and tire marks had no EVP doc, pointed to VPP).
Visuals:
- Mermaid: PhysicsMaterial → GroundMaterial → TireMarksRenderer / TireParticleEmitter, with VehicleTireEffects on the vehicle.
- Image: Ground Materials prefab Inspector.
Reuse:
- Draft "Ground Materials": merge into this page. The prefab is now `Ground Materials`; `PhysicMaterial` → `PhysicsMaterial`.
- Community finding 32, tire marks not showing: rewrite (EVP's own docs) → this page, Tire marks and smoke; Troubleshooting "Tire marks don't show, or hide under road meshes".
- How-to candidate "Ground materials, tire marks and smoke per surface" → this page, Tire marks and smoke.
- Gap 6 → this page.
-->
