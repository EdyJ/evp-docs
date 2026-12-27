# Player input options

<!--
Brief
Type: how-to.
Summary: `VehicleInput`: Auto Reverse (Delay, Direct Throttle, Latch Stop), Brake Hold and how to disable it, smoothing rates per input; empty action fields and **Assign default actions**.
Sources:
- AI Skill `evp-script-vehicle-control` (`Assets/EVP6/Agents/Skills/evp-script-vehicle-control/SKILL.md`), workflow "Configure the player input".
- `Assets/EVP6/Edy's Vehicle Physics - Changelog.md`, section 6.0, Features, `VehicleInput`.
- #55 comment, community findings 8 (stop before reversing) and 27 (steering returns too fast).
- Upgrade finding (#58 "Where"), empty action fields: no error is logged and the vehicle ignores the keyboard. Applies to EVP components in the user's own prefabs and scenes that are neither instances nor variants of the package prefabs. The Inspector of each component with action fields shows an Info message below them while any is empty, with an **Assign default actions** button that fills only the empty ones (`InspectorTools.EmptyActionsInfo` in `Assets/EVP6/Scripts/Editor/InspectorTools.cs`; #59).
- Upgrade finding (#58 "Where"), Brake Hold is on by default: disable `VehicleInput.brakeHold` for the EVP 5 behavior.
Visuals:
- Mermaid: Auto Reverse state diagram (forward, stopped, reverse; latch stop).
- Image: VehicleInput Inspector.
- Image: empty-actions Info message with the button.
Reuse:
- Community finding 8, stop before reversing: rewrite → this page; FAQ "How do I stop fully before reversing?".
- Community finding 27, steering returns too fast: rewrite → this page (smoothing rates).
- Draft (evp-docs at commit `c217d99`) `docs/faq.md`, "How to configure the Input parameters": drop. The Input Manager is no longer used.
- Upgrade finding empty action fields → Troubleshooting "The vehicle ignores the keyboard or gamepad", this page, the upgrade entry.
- Upgrade finding Brake Hold → FAQ "Why does the vehicle stay braked after stopping?", this page, the upgrade entry.
Linked from:
- FAQ "How do I stop fully before reversing?"
- FAQ "Why does the vehicle stay braked after stopping?"
-->
