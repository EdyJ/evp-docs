# Vehicle audio

`VehicleAudio` on the vehicle root plays the engine, tires, impacts, body drags and wind. It drives the pitch and volume of looping audio sources in the vehicle, and plays one-shot clips for impacts, bumps and scratches. The package vehicles have it; the clips are in `Assets/EVP6/Art/Audio`.

## Add audio to a vehicle

1. Add **VehicleAudio** to the vehicle root.
2. Create an empty child of the vehicle named `Audio`.
3. For each looping sound, add a child of `Audio` with an **Audio Source**, assign its clip, and drag it onto its field:

    | Field | Group | Package clip |
    |---|---|---|
    | **Audio Source** | [Engine](../../components/vehicle-audio.md#engine) | `8000-clickfix` |
    | **Turbo Audio Source** | [Engine Extras](../../components/vehicle-audio.md#engine-extras) | `turbo` |
    | **Transmission Audio Source** | [Engine Extras](../../components/vehicle-audio.md#engine-extras) | `gearwhine` |
    | **Skid Audio Source** | [Wheels](../../components/vehicle-audio.md#wheels) | `skid loop 4` |
    | **Offroad Audio Source** | [Wheels](../../components/vehicle-audio.md#wheels) | `gravel loop 1` |
    | **Hard Drag Audio Source** | [Drags](../../components/vehicle-audio.md#drags) | `scrape loop 8` |
    | **Soft Drag Audio Source** | [Drags](../../components/vehicle-audio.md#drags) | `scrape loop 4` |
    | **Wind Audio Source** | [Wind](../../components/vehicle-audio.md#wind) | `wind_ext` |

4. Add one more child with an **Audio Source** and no clip, and drag it onto **Audio Clip Template**, at the top of [VehicleAudio](../../components/vehicle-audio.md). The one-shot sounds copy its settings.
5. Assign the one-shot clips:

    | Field | Group | Package clip |
    |---|---|---|
    | **Turbo Dump Clip** | [Engine Extras](../../components/vehicle-audio.md#engine-extras) | `Turbo Dump` |
    | **Bump Audio Clip** | [Wheels](../../components/vehicle-audio.md#wheels) | `tire impact mid` |
    | **Hard Impact Audio Clip** | [Impacts](../../components/vehicle-audio.md#impacts) | `hood impact 8a` |
    | **Soft Impact Audio Clip** | [Impacts](../../components/vehicle-audio.md#impacts) | `hood impact 7` |
    | **Scratch Audio Clip** | [Drags](../../components/vehicle-audio.md#drags) | `metal scratch` |

6. Enter Play mode and drive.

`VehicleAudio` plays the looping sources itself and sets them to loop. Every source and clip is optional: an empty field skips that sound. The audio sources must be children of the vehicle. In the Editor, a source outside the vehicle is ignored, with a warning in the Console. The scene needs an Audio Listener: the `Camera Controller` prefab has one.

## Engine

The engine sound is one looping clip whose pitch follows a simulated engine rpm. There is no engine in the physics: the rpm comes from the speed of the drive wheels, spread over simulated gears.

```mermaid
graph LR
  Wheels[Drive wheels rpm] -->|x Wheels To Engine Ratio| Trans[Transmission rpm]
  Trans --> Gear[Simulated gear and engine rpm]
  Gear --> Pitch[Pitch and volume of the engine clip]
```

The gears, the rpm range and the pitch and volume at each end are in the [Engine](../../components/vehicle-audio.md#engine) group. With no drive wheels, there is no engine sound.

## Match the engine sound to a vehicle

Set the values of [Engine](../../components/vehicle-audio.md#engine) in this order:

1. Pitch range: **Idle Pitch** and **Max Pitch**, so the clip sounds right at idle and at the highest rpm.
2. Rpm range: **Idle Rpm** and **Max Rpm**.
3. Gearbox: **Gears**, **Gear Down Rpm** and **Gear Up Rpm**.
4. **Wheels To Engine Ratio**, so the top gear is reached before the top speed. The top gear starts at this transmission rpm:

    (**Gear Up Rpm** − **Idle Rpm**) + (**Gears** − 2) × (**Gear Up Rpm** − **Gear Down Rpm**)

    With the `Sport Coupe` values below, 16600 rpm. The rpm of a wheel is speed / (2π × radius) × 60: a wheel of 0.33 m radius at 40 m/s (144 km/h) turns at 1158 rpm. A ratio of 16600 / 1158 ≈ 14.3 starts the top gear at that speed.

5. Drive and check the gear changes. The telemetry (<kbd>Y</kbd>) shows the simulated gear and rpm in its "Audio gear/rpm" line.

The `Sport Coupe` uses **Idle Rpm** 2000, **Max Rpm** 9000, **Max Pitch** 2, **Gears** 7, **Gear Down Rpm** 5400, **Gear Up Rpm** 7600 and **Wheels To Engine Ratio** 13.6.

[Engine Extras](../../components/vehicle-audio.md#engine-extras) adds two layers that follow the same rpm: the turbo, with a dump clip on gear changes up and throttle releases, and the transmission whine.

## Tires

The [Wheels](../../components/vehicle-audio.md#wheels) group plays three sounds:

- Skid: tires slipping on Hard surfaces and on colliders with no ground material.
- Off-road: tires rolling on Soft surfaces.
- Bump: sudden increases of the suspension load.

The surface types come from [Ground materials](ground-materials.md#surface-entries).

## Impacts, drags and wind

- [Impacts](../../components/vehicle-audio.md#impacts): the hard or the soft clip, by the surface type of what the vehicle hits. With only **Hard Impact Audio Clip**, it plays for every impact.
- [Drags](../../components/vehicle-audio.md#drags): the body scraping on a Hard or Soft surface plays its looping source. **Scratch Audio Clip** plays at random while scraping on Hard surfaces.
- [Wind](../../components/vehicle-audio.md#wind): rises with the vehicle speed.

## See also

- [VehicleAudio](../../components/vehicle-audio.md)
- [Simulate a manual gearbox](../../scripting/recipes/manual-gearbox.md)
