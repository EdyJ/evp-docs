# Add a vehicle to a scene

Put a drivable vehicle with a follow camera in any scene. The vehicle prefabs are complete: physics, input, audio, damage and tire effects are already set up.

## Choose a vehicle

The prefabs are in `Assets/EVP6/Prefabs/Vehicles`:

| Prefab | Character | Mass |
|---|---|---|
| `Sport Coupe` | Fast, grippy sports car | 1200 kg |
| `Sport Coupe II` | Lighter sports car | 1000 kg |
| `Sport Coupe Drift` | Drift setup | 1000 kg |
| `L200-Blue` | Soft, slow off-road pickup | 1000 kg |
| `L200-Red` | Stiffer pickup | 1000 kg |
| `L200-Green-AI` | Pickup that drives itself at random, no player input | 1000 kg |
| `Bus` | Heavy bus | 13500 kg |

The full values of each prefab are in [Reference setups](../guides/handling/reference-setups.md#vehiclecontroller).

## Add the vehicle

The ground needs colliders: vehicles fall through geometry without them.

1. Open your scene. For a test scene, create one with **File > New Scene** and drag `Assets/EVP6/Prefabs/Demo World/The City` into it.
2. Drag a vehicle prefab into the scene, about 0.5 m above the ground.
3. Drag `Assets/EVP6/Prefabs/Camera Controller` into the scene.
4. Disable the previous camera of the scene, such as `Main Camera`. The `Camera Controller` has its own Camera and Audio Listener.
5. Select `Camera Controller` and drag the vehicle into the **Target** field of `VehicleCameraController`.
6. Drag `Assets/EVP6/Prefabs/Ground Materials` into the scene. See [Ground materials](#ground-materials).
7. Enter Play mode.

The vehicle settles on its suspension, responds to the [controls](demo-scenes.md#controls), and the camera follows it.

!!! example "Image: Hierarchy of the finished scene"

    The Hierarchy window with The City, Sport Coupe, Camera Controller (expanded, showing its Main Camera child) and Ground Materials.

    `docs/img/get-started/add-vehicle-hierarchy.png`

!!! example "Image: Camera Controller with the target set"

    The Inspector of Camera Controller, with the vehicle assigned to the Target field of VehicleCameraController.

    `docs/img/get-started/camera-controller-target.png`

!!! tip "Start from the simple scene"

    `The City - Simple Scene` in `Assets/EVP6/Scenes` is this same setup with the `L200-Red`, plus a telemetry overlay. Open it and save a copy in your own folder with **File > Save As**: a package update overwrites the files in `Assets/EVP6`.

Keep the vehicle linked to its prefab: your changes are stored as overrides, and package updates to the prefab still reach it.

## Ground materials

The `Ground Materials` prefab holds a `GroundMaterialManager`. It maps the physics materials of the ground colliders to grip, drag, tire marks and smoke or dust.

- Without it, the vehicles drive with their **Default Ground Grip** and **Default Ground Drag** on every surface, and leave no tire marks or smoke.
- It must be in the scene before the vehicles are enabled: each vehicle looks it up when it's enabled.

Your own surfaces are configured as described in [Add a surface](../guides/effects/ground-materials.md#add-a-surface).

## Next steps

- [Several vehicles](multiple-vehicles.md)
- [Create a vehicle from a 3D model](../guides/vehicles/create-vehicle.md)
- [Camera modes](../guides/camera/camera-modes.md)
- [Tuning basics](../guides/handling/tuning-basics.md)
