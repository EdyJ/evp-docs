# Vehicle audio

`VehicleAudio` on the vehicle root plays the engine, tires, impacts, body drags and wind. It drives the pitch and volume of looping audio sources in the vehicle, and plays one-shot clips for impacts, bumps and scratches. The package vehicles have it; the clips are in `Assets/EVP6/Art/Audio`.

## Add audio to a vehicle

1. Add **VehicleAudio** to the vehicle root.
2. Create an empty child of the vehicle named `Audio`.
3. For each looping sound, add a child of `Audio` with an **Audio Source**, assign its clip, and drag it onto its field:

    | Field | Group | Package clip |
    |---|---|---|
    | **Audio Source** | **Engine** | `8000-clickfix` |
    | **Turbo Audio Source** | **Engine Extras** | `turbo` |
    | **Transmission Audio Source** | **Engine Extras** | `gearwhine` |
    | **Skid Audio Source** | **Wheels** | `skid loop 4` |
    | **Offroad Audio Source** | **Wheels** | `gravel loop 1` |
    | **Hard Drag Audio Source** | **Drags** | `scrape loop 8` |
    | **Soft Drag Audio Source** | **Drags** | `scrape loop 4` |
    | **Wind Audio Source** | **Wind** | `wind_ext` |

4. Add one more child with an **Audio Source** and no clip, and drag it onto **Audio Clip Template**. The one-shot sounds copy its settings.
5. Assign the one-shot clips:

    | Field | Group | Package clip |
    |---|---|---|
    | **Turbo Dump Clip** | **Engine Extras** | `Turbo Dump` |
    | **Bump Audio Clip** | **Wheels** | `tire impact mid` |
    | **Hard Impact Audio Clip** | **Impacts** | `hood impact 8a` |
    | **Soft Impact Audio Clip** | **Impacts** | `hood impact 7` |
    | **Scratch Audio Clip** | **Drags** | `metal scratch` |

6. Enter Play mode and drive.

`VehicleAudio` plays the looping sources itself and sets them to loop. Every source and clip is optional: an empty field skips that sound. The audio sources must be children of the vehicle; any other is disabled with a warning in the Console. The scene needs an Audio Listener: the `Camera Controller` prefab has one.

## Engine

The engine sound is one looping clip whose pitch follows a simulated engine rpm. There is no engine in the physics: the rpm comes from the speed of the drive wheels, spread over simulated gears.

```mermaid
graph LR
  Wheels[Drive wheels rpm] -->|x Wheels To Engine Ratio| Trans[Transmission rpm]
  Trans --> Gear[Simulated gear and engine rpm]
  Gear --> Pitch[Pitch and volume of the engine clip]
```

- The transmission rpm is the average rpm of the wheels marked **Drive**, multiplied by **Wheels To Engine Ratio**.
- First gear goes from **Idle Rpm** to **Gear Up Rpm**. Each next gear goes from **Gear Down Rpm** to **Gear Up Rpm**.
- In the top gear the rpm keeps rising up to **Max Rpm**.
- The pitch goes from **Idle Pitch** at **Idle Rpm** to **Max Pitch** at **Max Rpm**.
- With no drive wheels, there is no engine sound.

**Idle Rpm**, **Idle Pitch**, **Idle Volume**
:   Sound at idle. Default 600, 0.25, 0.4.

**Max Rpm**, **Max Pitch**, **Max Volume**
:   Sound at the highest rpm. Default 6000, 1.5, 0.6.

**Throttle Rpm Boost**, **Throttle Volume Boost**
:   Extra rpm and volume at full throttle. Default 500, 0.4.

**Wheels To Engine Ratio**
:   Transmission rpm per drive wheel rpm. Higher values raise the rpm and shift up sooner at the same speed. Default 16.

**Gears**
:   Number of simulated gears. 1 for a single-speed vehicle. Default 5.

**Gear Down Rpm**, **Gear Up Rpm**
:   Rpm range of the gears above first. Default 2500, 5000.

**Gear Up Rpm Rate**, **Gear Down Rpm Rate**
:   How fast the rpm settles after a gear change up or down. Default 5, 6.

**Volume Change Rate Up**, **Volume Change Rate Down**
:   How fast the volume rises and falls. Default 48, 16.

## Match the engine sound to a vehicle

Set the values in this order:

1. Pitch range: **Idle Pitch** and **Max Pitch**, so the clip sounds right at idle and at the highest rpm.
2. Rpm range: **Idle Rpm** and **Max Rpm**.
3. Gearbox: **Gears**, **Gear Down Rpm** and **Gear Up Rpm**.
4. **Wheels To Engine Ratio**, so the top gear is reached before the top speed. The top gear starts at this transmission rpm:

    (**Gear Up Rpm** − **Idle Rpm**) + (**Gears** − 2) × (**Gear Up Rpm** − **Gear Down Rpm**)

    With the defaults, 11900 rpm. The rpm of a wheel is speed / (2π × radius) × 60: a wheel of 0.33 m radius at 40 m/s (144 km/h) turns at 1158 rpm. A ratio of 11900 / 1158 ≈ 10.3 starts the top gear at that speed.

5. Drive and check the gear changes. The telemetry (<kbd>Y</kbd>) shows the simulated gear and rpm in its "Audio gear/rpm" line.

The Sport Coupe uses **Idle Rpm** 2000, **Max Rpm** 9000, **Max Pitch** 2, **Gears** 7, **Gear Down Rpm** 5400, **Gear Up Rpm** 7600 and **Wheels To Engine Ratio** 13.6.

**Engine Extras** adds two layers that follow the same rpm: the turbo, from **Turbo Min Rpm** to **Turbo Max Rpm**, with a dump clip on gear changes up and throttle releases; and the transmission whine, rising with the transmission rpm.

## Tires

**Wheels** group:

- **Skid Audio Source**: tires slipping on Hard surfaces and on colliders with no ground material, from **Skid Min Slip** to **Skid Max Slip** (m/s). Default 2 / 7.
- **Offroad Audio Source**: tires rolling on Soft surfaces, from **Offroad Min Speed** to **Offroad Max Speed** (m/s). Default 1 / 20.
- **Bump Audio Clip**: sudden changes of the suspension load, from **Bump Min Force Delta** to **Bump Max Force Delta** (N per physics step).

The surface types come from [Ground materials](ground-materials.md).

## Impacts, drags and wind

- **Impacts**: **Hard Impact Audio Clip** or **Soft Impact Audio Clip**, by the surface type of what the vehicle hits. With only the hard clip, it plays for every impact. Volume and pitch grow from **Min Speed** to **Max Speed** (m/s) of the impact.
- **Drags**: the body scraping on a Hard or Soft surface plays its looping source, from **Min Speed** to **Max Speed** (m/s). **Scratch Audio Clip** plays at random while scraping on Hard surfaces.
- **Wind**: rises with the vehicle speed, from **Min Speed** to **Max Speed** (m/s). Default 3 / 30.

## See also

- [VehicleAudio](../../components/vehicle-audio.md)
- [Simulate a manual gearbox](../../scripting/recipes/manual-gearbox.md)
