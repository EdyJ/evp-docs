# TireMarksRenderer

Draws tire marks as a single dynamic mesh. Goes on its own scene GameObject, referenced by the **Marks Renderer** of the entries of [GroundMaterialManager](ground-material-manager.md#ground-materials). The `Ground Materials` prefab has three as children: `Skidmarks Renderer`, `Offroad Trails Renderer` and `Sand Marks Renderer`. [VehicleTireEffects](vehicle-tire-effects.md) on each vehicle adds the marks; its **Tire Width** sets their width.

- When enabled, it moves its GameObject to the world origin with no rotation, and adds a `MeshFilter` and a `MeshRenderer` if they're missing.
- **Material** is assigned to the `MeshRenderer` only when the component creates it. With an existing `MeshRenderer`, set the material there.
- When **Max Marks** is reached, new marks replace the oldest ones.

!!! example "Image: TireMarksRenderer Inspector"

    The TireMarksRenderer Inspector of `Skidmarks Renderer` in the `Ground Materials` prefab.

    `docs/img/components/tire-marks-renderer-inspector.png`

**Mode** (`mode`)
:   What the intensity of the marks depends on. See [`Mode`](#mode).

**Pressure Boost** (`pressureBoost`)
:   0 – 1. Raises the intensity of the marks at low tire load. 0 is linear with the load.

**Max Marks** (`maxMarks`)
:   10 – 16000. Number of mark segments the renderer shows. Allocated when the component is enabled.

**Min Distance** (`minDistance`)
:   m. Minimum distance between two consecutive mark points.

**Ground Offset** (`groundOffset`)
:   m. Height of the marks above the surface.

**Texture Offset Y** (`textureOffsetY`)
:   Texture coordinate inset at both ends of each segment, for the continuity of the texture between segments.

**Fade Out Range** (`fadeOutRange`)
:   0 – 1. Fraction of **Max Marks**, the oldest ones, that fades out progressively.

**Material** (`material`)
:   Material of the marks. The intensity is in the alpha of the vertex colors. Shipped: `Skidmarks`, `OffroadMarks` and `SandMarks` in `Assets/EVP6/Art/Visual Effects/Tire marks`.

## Guides

- [Tire marks and smoke](../guides/effects/tire-marks-smoke.md)
- [Ground materials](../guides/effects/ground-materials.md)

## API

`AddMark()` { #addmark }
:   `int AddMark(Vector3 pos, Vector3 normal, float pressureRatio, float skidRatio, float width, int lastIndex)`. Adds a mark point at `pos` on a surface with `normal`, and the segment from the previous point of the same tread. `VehicleTireEffects` calls it for each wheel.

    - `pressureRatio`, `skidRatio`: 0 to 1. Combined into the intensity per **Mode**.
    - `width`: m.
    - `lastIndex`: the value the previous call for the same tread returned. −1 starts a new tread.
    - Returns the index to pass as `lastIndex` in the next call, or −1 when no mark was added: zero intensity, or the component is disabled.

`Clear()` { #clear }
:   `void Clear()`. Removes all the marks. Does nothing while the component is disabled.

`Mode` { #mode }
:   Enum. Values of **Mode**:

    - `PressureAndSkid`: intensity from the tire load and the tire slip: marks only where the tire slips. For skid marks on asphalt.
    - `PressureOnly`: intensity from the tire load: marks wherever the tire rolls. For trails on soft ground.
