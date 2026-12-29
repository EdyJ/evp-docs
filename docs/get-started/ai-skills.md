# AI Skills

EVP includes skills for your coding agent: instructions and editor snippets that let the agent set up, create, tune and script EVP vehicles in your project. The skills are written for the agent; this documentation is written for you.

## The skills

Each skill is a folder in `Assets/EVP6/Agents/Skills` with a `SKILL.md`:

| Skill | Covers |
|---|---|
| `evp-setup-and-overview` | Install check, requirements, project settings, demo scenes, package file map, and the index of the other skills |
| `evp-add-vehicle-to-scene` | The vehicle prefabs in a scene with a camera, several vehicles, telemetry |
| `evp-create-custom-vehicle` | A 3D model made drivable: rigidbody, wheel colliders, wheels, input |
| `evp-tune-handling` | Speed, acceleration, grip, drift, brakes, stability, suspension. Includes the values of every vehicle prefab |
| `evp-script-vehicle-control` | Driving and reading vehicles from code, AI drivers, impacts, reset, input options and bindings |
| `evp-configure-camera` | Camera modes, onboard view, chase framing, camera collisions |
| `evp-effects-and-surfaces` | Ground surfaces, tire marks and smoke, audio, damage, brake lights, nitro |
| `evp-upgrade-from-evp5` | A project upgraded from EVP 5: script fixes for the breaking changes, input actions, telemetry font, camera values, tire effect shaders, project settings and checks |

!!! example "Image: Skills in the Project window"

    The Project window with `Assets/EVP6/Agents/Skills` expanded, showing the eight skill folders, one of them open with its `SKILL.md`, and the `AGENTS.md` and `CLAUDE.md` files of `Assets/EVP6`.

    `docs/img/get-started/ai-skills-project-window.png`

## How agents find them

- `Assets/EVP6/AGENTS.md` lists the skills and the tasks each one covers.
- `Assets/EVP6/CLAUDE.md` imports `AGENTS.md`, for agents that read `CLAUDE.md` files.

An agent that starts at the root of your project reads its `AGENTS.md` or `CLAUDE.md` there. For it to find the EVP skills, that file must mention the one in `Assets/EVP6`.

## Mention them in your project's agent file

The readme adds the mention for you:

1. Select `Edy's Vehicle Physics - Readme` in `Assets/EVP6`.
2. When your project has its own `AGENTS.md` or `CLAUDE.md` and none mentions the files in `Assets/EVP6`, the **Project Settings** section reports it. Press **Fix**.
3. Confirm the line shown in the dialog. It is added at the end of your file.

The line depends on the file. Its path is relative to the file; these are the lines for a file in the project folder:

| File | Line added |
|---|---|
| `AGENTS.md` | ``Read `Assets/EVP6/AGENTS.md` before working with Edy's Vehicle Physics (EVP).`` |
| `CLAUDE.md` | `@Assets/EVP6/CLAUDE.md` |

The readme looks for the files in the folders above `Assets/EVP6`, up to the root of your repository, or up to the project folder when there is no repository. It reports the file closest to `Assets/EVP6`, `AGENTS.md` first. A project with no agent file of its own reports nothing.

## Example requests

- "Check the EVP installation and fix the project settings."
- "Add a drivable Sport Coupe to this scene with a camera that follows it."
- "Make my pickup model drivable with EVP."
- "The car understeers at high speed. Make it turn better."
- "Make the car drift."
- "Write an AI driver that follows these waypoints."
- "Start the camera in the onboard view."
- "Make the grass slippery and add dust behind the wheels."
