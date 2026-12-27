# Create a vehicle from a 3D model

<!--
Brief
Type: how-to.
Summary: Model requirements (separate wheel objects with centered pivots, Unity axes, scale 1 on the rigidbody and WheelColliders, Read/Write for damaged meshes); body, mass and colliders; WheelColliders and the `wheels` array; the **Adjust WheelColliders to their meshes** context menu; wheel visuals; center of mass; optional components.
Sources:
- AI Skill `evp-create-custom-vehicle` (`Assets/EVP6/Agents/Skills/evp-create-custom-vehicle/SKILL.md`), all workflows.
- EVP 5 user guide (https://www.edy.es/dev/vehicle-physics/user-guide/), "Wheel Collider".
- Draft (evp-docs at commit `c217d99`) `docs/faq.md`, "Scaled vehicles don't work correctly".
- #55 comment, community findings 1 (own model requirements) and 41 (wheels sideways), gap 5 (rigging a 3D model: wheel orientation, pivots, Read/Write for damage, collider setup; EVP 5 relied on the video https://www.youtube.com/watch?v=1gr7gxYKrRU and VPP's 3D-model page).
- `Assets/EVP6/Scripts/VehicleController.cs`, `[ContextMenu]` methods.
Visuals:
- Mermaid: required hierarchy (root with Rigidbody + VehicleController → body, colliders, WheelColliders, wheel meshes).
- Image: wheel pivot centered on the mesh.
- Image: WheelCollider gizmo matched to the tire.
- Image: VehicleController gizmo showing the center of mass.
Reuse:
- Draft `docs/user-guide/rigging-vehicles.md`: drop, three-line stub. Topic → this page.
- Draft `docs/faq.md`, "How to create a vehicle from scratch?" (video `8stasJIfx6I`): rewrite → this page. The video is EVP 5 era: embed only if the user confirms it still matches EVP 6.
- Draft `docs/faq.md`, "Scaled vehicles don't work correctly": reuse → Troubleshooting "Scaled vehicles don't work" and this page.
- EVP 5 user guide, "How to create a vehicle from scratch": drop, empty heading. Topic → this page.
- EVP 5 user guide, "Wheel Collider": rewrite → VehicleController "WheelCollider settings", and this page (the context menu still exists).
- Community finding 1, own model requirements: merge into this page; Troubleshooting "Wheels spin sideways or face the wrong way" and "The car behaves erratically after impacts".
- Community finding 41, wheels sideways: reuse → Troubleshooting "Wheels spin sideways or face the wrong way".
- Gap 5 → this page.
Linked from:
- Troubleshooting "Wheels spin sideways or face the wrong way."
- Troubleshooting "Scaled vehicles don't work."
Redirects: `/user-guide/rigging-vehicles/` → this page.
-->
