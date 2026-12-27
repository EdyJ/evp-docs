# FAQ

<!--
Brief
Type: FAQ.
Summary: Grouped questions, each a heading with a permalink so other pages and the redirects can link to it. Entries are headings, not collapsible blocks, so anchors and search hits land on them. → = link to the page holding the detail.
Sources:
- #55 comment, community findings (all groups).
- Draft (evp-docs at commit `c217d99`) `docs/faq.md`.
- #57 conclusion: verified steps, Unity-upgrade items, Breaking-change table, and its follow-ups (Two Sided shadows, Built-In shadows).
Visuals:
- Mermaid, in the upgrade entry: upgrade sequence (delete EVP5 → Input System → import → fix scripts → Enable & Restart → readme Fix → assign actions, font, camera values).
Entries:
Installing and upgrading
1. Which Unity versions and render pipelines does EVP 6 support? Community finding 3, with 2 merged: the Asset Store serves the version matching the Unity version. → Installation.
2. Upgrading from EVP 5 (heading below, anchor `#upgrading-from-evp-5`). Sources: #57 conclusion; #54 "Next planning steps"; upgrade findings (#58 "Where") on empty action fields, Active Input Handling, Brake Hold, Two Sided shadows. Delete `EVP5` first; the key trap up front (until your scripts compile, the Input System and EVP 6 aren't loaded and the readme doesn't appear); Unity-upgrade items; Breaking-change table; **Assign default actions** (#59) for the action fields; font; camera values; Brake Hold; Two Sided shadows on configured copies (package vehicle prefabs and `The City` cast Two Sided shadows; configured copies of EVP 5 prefabs keep Cast Shadows On). Links to Troubleshooting "The vehicle ignores the keyboard or gamepad", "Built-In RP: tire marks have no shadows...", "My copied vehicles cast different shadows...".
3. Do I keep Active Input Handling on Both? Upgrade finding: keep **Both** while the user's scripts use `UnityEngine.Input`; with New, `Input.GetKeyDown` throws `InvalidOperationException` every frame. → Installation.
4. Where do I buy EVP? → Asset Store link.
What EVP is
5. Does EVP simulate the engine, gearbox, clutch or differential? Community findings 16, 15, gap 2. → Simulate a manual gearbox, Differential presets.
6. Does EVP use the WheelCollider friction curves? Community finding 14.
7. How is EVP different from Vehicle Physics Pro? Community finding 44. → EVP and VPP.
8. Is the source code included? Can I write my own components? Community finding 47. → Scripting overview.
9. Is EVP suitable for multiplayer? Community findings 36, 37. → Networked multiplayer.
10. Which platforms does it run on? Community finding 39.
11. Can I simulate soft bodies or realistic suspension geometry? Community finding 25. → EVP and VPP.
12. Can I make motorcycles? Community finding 21.
13. Can I make skid-steer or tank-like vehicles? Community finding 22: unanswered; deferred to the end of the writing work, needs research.
14. How many wheels can a vehicle have? Community finding 23: 1 to 20, a PhysX limit on WheelColliders; confirmed by the user.
15. Will there be an ECS / DOTS version? Community finding 46.
Input and control
16. How do I add touch controls for mobile? Community finding 4. → Touch controls.
17. How do I use a steering wheel and pedals? Community finding 5. → Bindings, gamepads and steering wheels.
18. How do I use a gamepad or change the bindings? Community finding 6. → Bindings, gamepads and steering wheels.
19. How do I control a vehicle from a script or an AI? Community finding 7. → Drive a vehicle from code, AI drivers and path following.
20. How do I stop fully before reversing? Community finding 8. → Player input options.
21. Why does the vehicle stay braked after stopping? Upgrade finding: Brake Hold is on by default; disable `VehicleInput.brakeHold` for the EVP 5 behavior. → Player input options.
22. How do I switch between several player vehicles? Community finding 9. → Several vehicles.
Handling
23. How do I get a higher top speed or faster acceleration? Community finding 10. → Speed and acceleration.
24. What are the best settings for an arcade car? Community finding 11; draft `docs/faq.md` "Arcade cars". → Tuning basics, Reference setups.
25. How do I make a car drift? Community finding 19. → Drift.
26. How do I match a real car? Draft `docs/faq.md` "How to match real-world cars". → Tuning basics.
27. How do I do a static burnout? Community finding 17. → Static burnout.
Camera
28. Can I use EVP with VR? Community finding 26. → Per-vehicle views.
Effects, audio and damage
29. How do I match the engine sound to my vehicle? Community finding 28. → Vehicle audio.
30. What are Meshes, Colliders and Nodes in VehicleDamage? Community finding 30. → Damage and repair.
31. How do I add vehicle health or disable a wrecked vehicle? Community finding 31. → Impacts, damage and vehicle health.
32. How do I make wheels that don't spin? Community finding 24: `wheelUpdateRate = Disabled`. → VehicleController.
33. How do I add brake lights? Community finding 35. → Brake lights, steering wheel and nitro.
Performance
34. How does EVP perform on mobile, and with many vehicles? Community finding 38. → Many vehicles and performance.
Reuse:
- Community findings reused or rewritten into the entries above: 2 (merge into entry 1), 3, 14, 21, 22 (placed, deferred), 23, 24, 25, 39, 44, 46, 47.
- Community finding 34, EVP effects with other vehicle assets: drop. One ask, answer is "not directly"; nothing to document.
- Community finding 48, third-party kits: drop. EVP 6 compatibility unknown for every kit named; entries 9 and 19 cover the general case (rigidbody + four inputs).
- How-to candidate "Motorcycle on a 3–4 wheel base": drop as a page (a hint only, no procedure); entry 12 holds it.
- #55 comment, gap 2 → entry 5 and Home. Gap 8 (what EVP is not) → Home and the "What EVP is" group. Gap 9 (unanswered asks) → entry 13, Troubleshooting "The car jumps or shakes at rest" and "The car slowly turns with no input", Reset, respawn and pause.
- edy.es `/dev/vehicle-physics/upgrade-notes/`, "Upgrading projects from Unity 4" (import, vehicles table, WheelCollider spring/damper rule): drop, EVP 4 → 5, out of scope. "Old EVP4 resources": drop, dead EVP 4 links.
"Upgrading from EVP 5" is linked from: the Home admonition, the Installation admonition, the Changelog top note, Troubleshooting entries 1, 4 and 5, and the redirect target of edy.es `/dev/vehicle-physics/upgrade-notes/`.
Redirects: `/faq/` resolves as before; the package readme links `https://evp.vehiclephysics.com/faq`. edy.es `/dev/vehicle-physics/upgrade-notes/` → `/faq/#upgrading-from-evp-5` (WordPress 301, outside this repository).
-->

## Upgrading from EVP 5
