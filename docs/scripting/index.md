# Scripting overview

<!--
Brief
Type: scripting reference.
Summary: `EVP` namespace and assemblies (`EVP` in asmdef references), full source, the four controller inputs, execution order (`VehicleInput` → `FollowHeading` → `VehicleController`), writing own add-ons. The API reference lives in the API section of each component page: link there, don't repeat it.
Sources:
- `Assets/EVP6/Edy's Vehicle Physics - Changelog.md`, section 6.0, Features, "Assembly definitions".
- AI Skill `evp-setup-and-overview` (`Assets/EVP6/Agents/Skills/evp-setup-and-overview/SKILL.md`), "Boundaries".
- `Assets/EVP6/Scripts/Extra/FollowHeading.cs`, header comment.
- #55 comment, community finding 47 (source code).
Visuals:
- Mermaid: input flow. Input Actions → VehicleInput → controller inputs ← your script / AI → VehicleController → WheelColliders.
Reuse:
- Community finding 47, source code: reuse → this page; FAQ "Is the source code included? Can I write my own components?".
Linked from:
- FAQ "Is the source code included? Can I write my own components?"
-->
