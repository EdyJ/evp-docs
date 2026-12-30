# CODING_STANDARDS.md — Documentation authoring

Standards for content and markup in this Zensical site. Follow existing pages of the same type when unsure.

## Scope

- EVP 6 only. EVP 5 is named only where a user needs it: the FAQ entry "Upgrading from EVP 5", the changelog, the AI Skill that upgrades from EVP 5, and workarounds that use EVP 5 assets.
- `Scripts/Tools/` and the editor scripts in `Scripts/Editor/` are not documented. Their Inspector effects (custom inspectors, Info messages, buttons) are.
- The update policy is not mentioned anywhere on the site.
- Unity itself is not documented: state what EVP requires, not how the Editor, packages or Project Settings work. Setup steps may name the Unity UI they go through (Canvas, Configurable Joint, Input Actions editor, import settings) without explaining it.
- For a setting the in-Editor readme checks, a page may state the value EVP needs; the check itself is pointed to, not repeated.

## Writing style

- **Brief and concise**, for a reader with little time and patience. No introductions, fillers or recaps.
- Several elements go in a bulleted or numbered list, not a paragraph.
- Second person for procedures ("Add a `VehicleInput` component…"), present tense, direct and technical.
- American spelling ("behavior", "center").
- Units: SI (m, kg, N, m/s). Speeds may add km/h in parentheses.
- Spell out acronyms on first use on a page (center of mass (CoM), traction control (TC)).
- No hype outside Home and About.

## Verification

- Every claim is verified against the source in `D:\Vehicle Physics\Development\Edy's Vehicle Physics\Assets\EVP6\Scripts`: fields, `[Header]` groups, tooltips, and the custom inspectors in `Scripts/Editor/`.
- The other sources (readme, changelog, AI Skills, community findings, the old docs) are inputs, not authority.
- Inspector labels are written as the Inspector shows them, in bold: **Max Speed Forward**. Code names go in backticks: `maxSpeedForward`.
- Do not invent APIs. A member is documented only if it exists in the source.
- Document the members user scripts are meant to use. Public types and members that are internal machinery are left out: the camera mode classes, `CameraContext`, `CameraLookAround`, the internal fields of `WheelData`, `TireFxData` (`VehicleTireEffects`), `MarkPoint` (`TireMarksRenderer`). Unsupported extension points, such as custom camera modes, are not mentioned, not even to say they're unsupported.

## Page briefs

- A stub page holds its H1 and an HTML comment with its brief: type, summary, sources, visuals, reuse verdicts, the FAQ and Troubleshooting entries that link to it, and for component pages the API members it covers.
- Paths in briefs starting with `Assets/` are in the EVP development repository, `D:\Vehicle Physics\Development\Edy's Vehicle Physics`. "Draft" is this repository at commit `c217d99`. `#NN` are tickets in the EVP issue tracker.
- A page that is written loses its brief comment.

## Page anatomy

- One H1 (`# Title`) per file, matching the nav label. `##` for sections, `###` for subsections. Sentence case, except names (`VehicleController`, **Auto Reverse**). Inspector group titles are names: headings of Inspector groups and subgroups copy the Inspector's capitalization (**Visual Wheels**, from `[Header("Visual Wheels")]`).
- Entries other pages link to are headings, so they get a permalink anchor, or definition terms with an explicit id.

### How-to

Goal, then numbered steps, then results and links.

- Menu paths and Inspector labels exact and bold: **GameObject > Create Empty**.
- Keys as `<kbd>F1</kbd>`.
- A section links once to the group, on the component page, of the parameters it names. A field outside any group links to the component page. The guide gives the steps, the tuning advice and the values of the shipped prefabs; it doesn't repeat the parameter's definition or state default values.

### Component reference

1. What the component does and where it goes (vehicle root, scene object, camera).

    Fields outside any `[Header]` group or foldout follow the intro and the Inspector image placeholder, as a definition list with no heading. A `[Space]` gap is not a group.

2. One `##` block per Inspector group, as the inspector draws it (`[Header]` groups, foldouts of the custom inspector), in the same order. Parameters are a definition list: the Inspector label in bold and its field names in backticks, then the unit, range and effect, each only where it applies. Default values are not stated:

    ```markdown
    **Max Speed Forward** (`maxSpeedForward`)
    :   m/s. Top speed in forward gears.

    **Traction Control** (`tractionControl`, `tractionControlRatio`)
    :   Limits the slip of the drive wheels under throttle.
    ```

    Continuation lines of a definition are indented 4 spaces.

    Fields of a nested class are written as their path: **Idle Rpm** (`engine.idleRpm`).

    Default input actions and other default asset references are not stated either. The page states the Info message and the **Assign default actions** button: which fields it fills, from which actions of `Assets/EVP6/Settings/EVP Input Actions.inputactions`. It links to the controls table for the bindings:

    ```markdown
    While any action field is empty, the Inspector shows an Info message with an **Assign default actions** button. The button fills only the empty fields, with the actions of the `Camera` map in `Assets/EVP6/Settings/EVP Input Actions.inputactions`.

    The default bindings are listed in [Demo scenes and controls](../get-started/demo-scenes.md#camera).
    ```

3. `## Guides`, just before `## API`, only when a guide uses the component: links to those guides.
4. `## API`: the public members the Inspector doesn't show (properties, methods, events, nested types and enums), as a definition list. The term is the member name in backticks with an explicit id, the lowercase name; the definition starts with the type or signature:

    ```markdown
    `speed` { #speed }
    :   `float`, read-only. m/s. Speed along the vehicle's forward direction.

    `ResetVehicle()` { #resetvehicle }
    :   `void ResetVehicle()`. Puts the vehicle upright.
    ```

    - Enums and delegates are terms. The values of an enum are a bulleted list in its definition.
    - A class whose fields form an Inspector group (`VehicleAudio.Engine`, `VehicleCameraSetup.Settings`, `VehicleController.Wheel`, `VehicleInput.AxisRates`) gets a `###` heading after the definition list, with one sentence that links to the group, names the field it is the type of, and lists the class's fields. Its fields are not repeated as API members:

        ```markdown
        ### `Engine` { #engine-type }

        Serializable class of [Engine](#engine), the type of `engine`: `audioSource`, `idleRpm`, `idlePitch`…
        ```

    - Any other nested class or struct, one the Inspector doesn't draw as a group (`WheelData`), gets a `###` heading after the definition list, with its members as a definition list below. Their ids are prefixed with the type name: `{ #wheeldata-grounded }`.
    - A heading whose anchor would clash with a member id gets the id `<type>-type`: `` ### `WheelData` { #wheeldata-type } ``.
    - A component with no public members beyond its Inspector fields gets a one-line `## API` section saying so, so the Scripting pages have a target: "`VehicleTireEffects` has no public members other than its Inspector fields."

### Component overview

`components/index.md` hides the right sidebar (`hide: - toc` in the front matter). The components are a definition list under one `##` per group of the nav (Vehicle, Scene…), in nav order. The term is the linked component name; one definition gives its purpose, a second one where it goes and whether it's required.

### Scripting

Links to the members in the component pages' API sections, without repeating their descriptions.

### FAQ

Each entry is a heading with a permalink: a short answer, then a link to the page holding the detail.

### Troubleshooting

Each entry is a heading, then symptom, cause and fix.

### Product info

Home and About pages: feature lists, external store, demo and social links.

- Home uses grid cards (`<div class="grid cards" markdown>`) for its entry links.
- The social links are an icon row: on Home centered under the Asset Store badge, on About › Support under **Follow us**. X, Instagram, TikTok and LinkedIn, in this order. Each icon is an `<a>` with the platform name as `aria-label` and `title`, and its icon class:

    ```html
    <p class="evp-social" markdown>
    <a class="evp-social__x" href="https://x.com/VehiclePhysics" aria-label="X" title="X"></a>
    ...
    </p>
    ```

    Home adds `evp-social--center`. The icons are single-color SVGs in `docs/assets/social/`, with the `viewBox` cropped to the glyph.
- `about/changelog.md` is a verbatim copy of the package changelog, `Assets/EVP6/Edy's Vehicle Physics - Changelog.md`, below the page's H1 and its note on upgrading from EVP 5. It is updated on each package release.

## File and folder naming

- Pages: kebab-case `.md` under the folder of their tab: `about/`, `get-started/`, `guides/`, `components/`, `scripting/`, `faq/`. A section index page is `index.md`.
- Images: kebab-case `.png` under `docs/img/<tab>/`, where `<tab>` is the tab's folder name. Home uses `docs/img/home/`.
- Every page is in `nav` in `zensical.toml`. A new page adds its nav entry in the same change.

## Markup

### Links

- Internal links are relative links to `.md` files, so the strict build validates them: `[Drift](../handling/drift.md)`, `[speed](../../components/vehicle-controller.md#speed)`.
- Link to the section or API member that holds the detail. Link to the page only when the whole page is the target.
- Link text names the target page or control, not "click here".
- External links are plain Markdown links; `extra.js` opens them in a new window.

### Images

Until the image exists, a page holds a visible placeholder:

```markdown
!!! example "Image: VehicleInput Inspector"

    The VehicleInput Inspector with Auto Reverse and Brake Hold expanded.

    `docs/img/components/vehicle-input-inspector.png`
```

- The title says what the image is; the body describes what it must show and gives its target path.
- Searching for `"Image:` under `docs/` lists the placeholders. A page is published with none. Don't use the `example` admonition for anything else.
- Published images: `![Alt text](../img/components/vehicle-input-inspector.png)`, with meaningful alt text. `glightbox` makes them click-to-zoom.
- Editor captures keep the Editor skin and UI scale as they are. "A shipped vehicle" is the `Sport Coupe`. Scene view shots of the guide *Create a vehicle from a 3D model* and the Play-mode shots show the `VP Sport Coupe` (`Assets/EVP6 Private/Sport Coupe 2` in the Unity project).
- Inspector captures are taken from a floating Inspector window 500 px wide, locked to the object and tall enough to show no scrollbar. They show only the component's block, header included. Fields a description asks to highlight are cropped to, not annotated.
- Several windows in one image are placed side by side in one row, scaled to the same height.
- Play-mode captures are taken from a 1920 × 1080 Game view with the telemetry hidden, unless the image is about it. The demo scenes and the docs samples are shown as shipped.
- Related Play-mode images are independent images in a row of thumbnails, three per row, each with its own zoom: the image lines, one per line, inside `<div class="evp-shots" markdown>`. Labels are drawn into the images.
- A composite is used only for the states of one subject side by side, such as the brake lights off and on. It is at most 1920 px wide, with the tiles scaled down to fit and a transparent gap between them.
- Captures with text too small to scale down, such as the telemetry, are cropped instead.
- The Play-mode images are staged and built with the Editor scripts in `Assets/EVP6 Shots/Editor/` of the EVP development repository. `Assets/EVP6 Shots/README.md` records how each image is taken, and the images that come from other sources.

### Diagrams

Mermaid wherever a visual description helps understanding:

````markdown
```mermaid
graph LR
  Input[VehicleInput] --> Controller[VehicleController]
```
````

Colors go in the diagram's front-matter `themeVariables`, so the chart reads in both the light and dark schemes. Charts are checked in both schemes:

````markdown
```mermaid
---
config:
  themeVariables:
    xyChart:
      backgroundColor: "transparent"
      titleColor: "#888888"
---
xychart
  ...
```
````

### Formulas

Plain text in the prose or a code block, followed by bullet lists and worked examples. No math extension, MathJax or KaTeX.

### Videos

A `youtube-nocookie.com` iframe with the class `evp-video` (full width, 16:9), only for videos that show EVP 6:

```html
<iframe class="evp-video" src="https://www.youtube-nocookie.com/embed/8stasJIfx6I" title="..." allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
```

### Admonitions

- `note`, `tip`, `warning` for callouts; `example` is reserved for image placeholders.
- Title in double quotes: `!!! warning "Built-In render pipeline"`.
- `???` (collapsible) only for optional detail, never for FAQ or Troubleshooting entries.

### Tables and lists

- Definition lists for parameters, API members and component lists; pipe tables for other structured reference: controls, comparisons.
- Hyphen `-` for unordered lists; numbered lists for real sequences. Nested content indented with 4 spaces.

## Code samples

- Every complete C# script lives in the EVP development repository, in `Assets/EVP6 Docs Samples/Scripts/`. Every scene using one lives in `Assets/EVP6 Docs Samples/Scenes/`.
- Samples are user-style scripts: `using EVP;`, no namespace, following that repository's `CODING_STANDARDS.md`. Scenes are built from the package prefabs.
- A page shows a sample verbatim, in a `cs` code block whose title is the sample's file name:

    ````markdown
    ```cs title="VehicleSpeedometer.cs"
    using UnityEngine;
    using EVP;
    ...
    ```
    ````

- A change to the sample updates the page.
- Fragments of up to 5 lines stay inline in the page.
- Samples and fragments use only members documented on a component page, in its Inspector or API sections.
- Inline code for identifiers, field names, asset and folder paths. Package paths are written in full from `Assets/EVP6/` (`Assets/EVP6/Prefabs`).
- Scene, prefab and asset names go in backticks as the Project window shows them: the camera prefab is `Camera Controller`, not "camera rig".

## Theme, CSS and JS

- Stock Zensical theme. Branding: logo, favicon and palette in `zensical.toml`; the custom palette colors, the page backgrounds, the header tint, the fonts and the logo size in `extra.css`.
- Custom CSS and JS go in `docs/stylesheets/extra.css` and `docs/javascripts/extra.js`, both registered in `zensical.toml`.

## What not to do

- Do not edit generated output under `site/`.
- Do not disable strict mode or link validation. Fix what `zensical build --clean --strict` reports.
- Do not put agent process rules here. This file is authoring standards only.
