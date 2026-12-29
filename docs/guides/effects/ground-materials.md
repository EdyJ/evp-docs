# Ground materials

One `GroundMaterialManager` per scene defines the surfaces the vehicles drive on. Each entry maps a `PhysicsMaterial` to a grip, a drag, a surface type, and the tire marks and particles drawn on it. The wheels take the entry of the physics material of the collider under them.

```mermaid
graph LR
  Collider[Ground collider] --> PM[PhysicsMaterial]
  PM --> GM[GroundMaterial entry]
  GM --> Grip[Grip, Drag, Surface Type]
  GM --> TMR[TireMarksRenderer]
  GM --> TPE[TireParticleEmitter]
  VTE[VehicleTireEffects on the vehicle] --> TMR
  VTE --> TPE
```

The `Ground Materials` prefab (`Assets/EVP6/Prefabs`) has the manager, with entries for asphalt, off-road track, sand, grass and car bodies, and the renderers and emitters they use as children.

!!! example "Image: Ground Materials Inspector"

    The Ground Materials prefab selected: its children in the hierarchy, and the GroundMaterialManager Inspector with the Sand entry expanded.

    `docs/img/guides/ground-materials-inspector.png`

## Add surfaces to a scene

1. Drag the `Ground Materials` prefab into the scene. Keep one per scene.
2. Assign a physics material to the **Material** of each ground collider. The package ones are in `Assets/EVP6/Physics Materials`: `Grass`, `Sand`, `OffroadTrack`.
3. Leave the road colliders without a physics material: they use the asphalt entry.
4. Enter Play mode and drive on each surface.

The vehicles look for the manager when they are enabled. A manager added at runtime applies to the vehicles enabled after it.

## Surface entries

The fields of each element are in [Ground Materials](../../components/ground-material-manager.md#ground-materials). An entry with no **Physic Material** applies to the colliders without a physics material. **Surface Type** selects the sounds: Hard for tire skids and hard impacts and scrapes, Soft for off-road rumble and soft impacts and drags.

The entries of the `Ground Materials` prefab:

| Physic Material | Grip | Drag | Marks Renderer | Particle Emitter | Surface Type |
|---|---|---|---|---|---|
| None (asphalt) | 1 | 0.1 | `Skidmarks Renderer` | `Smoke Emitter` | Hard |
| `OffroadTrack` | 0.6 | 0.4 | `Offroad Trails Renderer` | | Soft |
| `Sand` | 0.7 | 1 | `Sand Marks Renderer` | `Dust Emitter` | Soft |
| `Grass` | 0.7 | 0.95 | `Offroad Trails Renderer` | | Soft |
| `CarBody` | 0.9 | 0.05 | | `Smoke Emitter` | Hard |

`CarBody` is the physics material of the package vehicle bodies: contacts with another vehicle use its entry.

## Add a surface

1. Create a physics material: **Assets > Create > Physics Material**.
2. Assign it to the colliders of that surface.
3. In the `Ground Materials` instance of the scene, add an element to **Ground Materials** and assign the physics material to **Physic Material**.
4. Set **Grip**, **Drag** and **Surface Type**, in [Ground Materials](../../components/ground-material-manager.md#ground-materials).
5. Assign a **Marks Renderer** and a **Particle Emitter** from the children of `Ground Materials`, or new ones ([Tire marks](tire-marks-smoke.md#tire-marks), [Smoke and dust](tire-marks-smoke.md#smoke-and-dust)).

The friction values of the physics material act on the vehicle body when it scrapes the ground, not on the tires. Tire grip comes from **Grip**.

## Unmapped colliders

A collider whose physics material has no entry, or any collider when the scene has no manager, uses **Default Ground Grip** and **Default Ground Drag** of the `VehicleController`, in [Wheel Contact](../../components/vehicle-controller.md#wheel-contact) under **Advanced Settings**. These surfaces have no tire marks or particles, and sound as Hard.

## Terrains

A terrain is one surface: the physics material of its `TerrainCollider`. The painted layers don't select surfaces. Different surfaces need separate colliders.

## Check the surface under the wheels

1. Enter Play mode.
2. Press <kbd>Y</kbd> to show the telemetry, then <kbd>Shift</kbd> + <kbd>Y</kbd> to switch it to ground materials.

Each wheel line shows the grip, the drag and the name of the physics material, or "no mat" for the entry without one. Unmapped colliders show neither. The telemetry is drawn by `VehicleTelemetry`, on the `Telemetry` object of the demo scenes, and on `:Vehicle Manager` in `The City - Multiple vehicles`: see [Telemetry](../handling/tuning-basics.md#telemetry).

## See also

- [Tire marks and smoke](tire-marks-smoke.md)
- [GroundMaterialManager](../../components/ground-material-manager.md)
