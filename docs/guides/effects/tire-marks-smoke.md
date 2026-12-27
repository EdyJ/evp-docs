# Tire marks and smoke

<!--
Brief
Type: how-to.
Summary: `VehicleTireEffects` on the vehicle; renderers and emitters per surface; `groundOffset` for marks under road meshes; `maxMarks` budget; Built-In shadow limitation.
Sources:
- AI Skill `evp-effects-and-surfaces` (`Assets/EVP6/Agents/Skills/evp-effects-and-surfaces/SKILL.md`), workflow "Tire marks and smoke".
- #55 comment, community findings 32 (tire marks not showing), 33 (marks under road meshes) and 38 (mobile performance / LOD).
- `Assets/EVP6/Edy's Vehicle Physics - Changelog.md`, section 6.0, Breaking changes (Built-In shadows, with its workaround).
- Upgrade finding (#58 "Where"), Built-In render pipeline: tire marks don't receive shadows, and smoke and dust particles cast solid square shadows. Known limitation, workaround in the changelog's 6.0 Breaking changes.
Visuals:
- Image: marks and smoke on asphalt and sand.
Reuse:
- Community finding 32, tire marks not showing: rewrite (EVP's own docs) → Ground materials, this page; Troubleshooting "Tire marks don't show, or hide under road meshes".
- Community finding 33, marks under road meshes: reuse → this page; same Troubleshooting entry.
- How-to candidate "Ground materials, tire marks and smoke per surface" → Ground materials, this page.
- Upgrade finding Built-In shadows → Troubleshooting "Built-In RP: tire marks have no shadows; smoke and dust cast square shadows", this page.
Linked from:
- Troubleshooting "Tire marks don't show, or hide under road meshes."
Links out:
- Troubleshooting "Built-In RP: tire marks have no shadows; smoke and dust cast square shadows."
-->
