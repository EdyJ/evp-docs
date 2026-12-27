# Installation

<!--
Brief
Type: how-to.
Summary: Requirements (Unity 6000.0+, render pipelines, Input System, Shader Graph in Built-In, Active Input Handling New or Both and when to keep Both), import, the in-Editor readme and its Project Settings **Fix** buttons, recommended physics/time/player settings with reasons. Admonition linking the FAQ entry "Upgrading from EVP 5" (../faq/index.md#upgrading-from-evp-5).
Sources:
- `Assets/EVP6/Edy's Vehicle Physics - Readme.md`: "Requirements", "Project settings".
- AI Skill `evp-setup-and-overview` (`Assets/EVP6/Agents/Skills/evp-setup-and-overview/SKILL.md`), workflows "Install the Input System requirement" and "Apply the recommended project settings".
- #55 comment, community findings 2 (old version downloaded) and 3 (Unity versions).
- #57 conclusion, verified upgrade steps 7–8.
- Upgrade finding (#58 "Where"), Active Input Handling: keep **Both** while the user's scripts use `UnityEngine.Input`. With New, `Input.GetKeyDown` throws `InvalidOperationException` every frame.
Visuals:
- Image: readme Inspector with the Project Settings section and Fix buttons.
- Image: Player settings, Active Input Handling.
Reuse:
- Draft (evp-docs at commit `c217d99`) `docs/user-guide/getting-started.md`, intro: rewrite → this page. Folder `EVP6`, requirements.
- Community finding 2, old version downloaded: merge into FAQ "Which Unity versions and render pipelines does EVP 6 support?".
- Community finding 3, Unity versions: rewrite → same FAQ entry.
- Upgrade finding Active Input Handling Both → FAQ "Do I keep Active Input Handling on Both?", Troubleshooting "My scripts throw `InvalidOperationException` on `UnityEngine.Input`", this page.
Linked from:
- FAQ "Which Unity versions and render pipelines does EVP 6 support?"
- FAQ "Do I keep Active Input Handling on Both?"
Redirects: `/user-guide/getting-started/` → this page (redirects plugin). edy.es `/dev/vehicle-physics/user-guide/` → this page (WordPress 301, outside this repository).
-->
