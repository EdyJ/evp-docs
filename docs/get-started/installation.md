# Installation

!!! warning "Upgrading from EVP 5"

    Follow [Upgrading from EVP 5](../faq/index.md#upgrading-from-evp-5) instead of this page. The order of the steps matters.

## Requirements

- **Unity 6000.0** or later, with the Built-In, Universal (URP) or High Definition (HDRP) render pipeline.
- The **Input System** package (`com.unity.inputsystem`). Without it the EVP scripts don't compile.
- **Active Input Handling** set to "Input System Package (New)" or "Both".
- The **Shader Graph** package (`com.unity.shadergraph`), required if the Built-In render pipeline is used. Without it the EVP materials render pink.

## Install EVP

1. Open your project in Unity 6000.0 or later, with the Input System installed and enabled.
2. Import Edy's Vehicle Physics from the Unity Package Manager or the [Asset Store](https://assetstore.unity.com/packages/tools/physics/edy-s-vehicle-physics-403).
3. The readme opens in the Inspector. If it doesn't, select **Edy's Vehicle Physics - Readme** in the `EVP6` folder. Check its **Project Settings** section to make sure the project settings are optimal.

!!! example "Image: Readme Project Settings"

    The Inspector of Edy's Vehicle Physics - Readme, with the Project Settings section listing several settings, each with its Fix button.

    `docs/img/get-started/readme-project-settings.png`

## Next steps

- [Demo scenes and controls](demo-scenes.md)
- [Add a vehicle to a scene](add-vehicle.md)
