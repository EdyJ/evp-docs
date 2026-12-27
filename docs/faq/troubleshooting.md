# Troubleshooting

<!--
Brief
Type: FAQ.
Summary: Symptom → cause → fix entries, each a heading with a permalink. → = link to the page holding the detail.
Sources:
- #55 comment, community findings 1, 12, 18, 32, 33, 40, 41, 43.
- Draft (evp-docs at commit `c217d99`) `docs/faq.md`, "Problem resolution".
- AI Skill `evp-setup-and-overview` (`Assets/EVP6/Agents/Skills/evp-setup-and-overview/SKILL.md`), "Common issues".
- Upgrade findings (#58 "Where"): empty action fields, Active Input Handling, Built-In shadows, Two Sided shadows (stated in the entries below).
Visuals: none.
Entries:
1. The vehicle ignores the keyboard or gamepad: empty action fields or Active Input Handling on Old. Empty action fields log no error; it applies to EVP components in the user's own prefabs and scenes that are neither instances nor variants of the package prefabs; the Inspector of each component with action fields shows an Info message below them while any is empty, with an **Assign default actions** button that fills only the empty ones (`InspectorTools.EmptyActionsInfo`). Sources: upgrade finding, empty action fields; setup skill "Common issues". Links to the FAQ entry "Upgrading from EVP 5" (../faq/index.md#upgrading-from-evp-5).
2. My scripts throw `InvalidOperationException` on `UnityEngine.Input`. Upgrade finding: with Active Input Handling New, `Input.GetKeyDown` throws every frame; keep **Both** while the scripts use `UnityEngine.Input`.
3. EVP materials render pink. Source: `Assets/EVP6/Edy's Vehicle Physics - Readme.md`, "Requirements" (Built-In + Shader Graph).
4. Built-In RP: tire marks have no shadows; smoke and dust cast square shadows. Upgrade finding, Built-In shadows: a known limitation, with its workaround in `Assets/EVP6/Edy's Vehicle Physics - Changelog.md`, 6.0 Breaking changes. Links to the upgrade entry; Tire marks and smoke links here.
5. My copied vehicles cast different shadows than the package prefabs (Two Sided). Upgrade finding: package vehicle prefabs and `The City` cast Two Sided shadows; configured copies of EVP 5 prefabs keep Cast Shadows On. Links to the upgrade entry.
6. Vehicles jitter or behave erratically: timestep, solver. Source: setup skill "Common issues".
7. The car jumps or shakes at rest. Draft `docs/faq.md` "The car jumps uncontrollably or shakes at rest"; community finding 40. Deferred to the end of the writing work: causes to verify.
8. The car slowly turns with no input. Community finding 18: unanswered; deferred to the end of the writing work.
9. Wheels spin sideways or face the wrong way. Community findings 41, 1. → Create a vehicle from a 3D model.
10. The car behaves erratically after impacts: meshes without Read/Write. Community finding 1. → Damage and repair.
11. Impacts cause a noticeable lag. Draft `docs/faq.md`. → Damage and repair.
12. Scaled vehicles don't work. Draft `docs/faq.md`. → Create a vehicle from a 3D model.
13. Tire marks don't show, or hide under road meshes. Community findings 32, 33. → Tire marks and smoke.
14. The handbrake doesn't lock the wheels. Community finding 43. → Brakes and driving aids.
15. The car is hard to turn at high speed. Community finding 12. → Grip and balance.
16. The demo scenes look washed out or too dark: Color Space. Source: setup skill "Common issues".
Reuse:
- Draft "The car jumps uncontrollably or shakes at rest": merge into entry 7.
- Draft "Impacts cause a noticeable lag": reuse → entry 11 (`Deform Colliders` → `VehicleDamage.colliders`).
- Draft "Scaled vehicles don't work correctly": reuse → entry 12 and Create a vehicle.
- Community finding 1, own model requirements: merge into Create a vehicle; entries 9, 10.
- Community finding 12, understeer at speed: rewrite → Grip and balance; entry 15.
- Community finding 18, drifts slowly with no input: placed → entry 8, deferred (unanswered).
- Community findings 32 and 33, tire marks: → entry 13.
- Community finding 40, jumps/shakes at rest: merge into entry 7, deferred (causes to verify).
- Community finding 41, wheels sideways: reuse → entry 9.
- Community finding 42, "green line infinite": drop. One ask, answered by email, cause unverified.
- Community finding 43, handbrake doesn't lock: reuse → Brakes and driving aids; entry 14.
- #55 comment, gap 9 (unanswered asks) → entries 7 and 8, among others.
-->
