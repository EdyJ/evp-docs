# VehicleAudio

Plays the sounds of the vehicle: engine with simulated gears, turbo and transmission, tire skid and offroad rumble, suspension bumps, body impacts and drags, and wind. Goes on the vehicle root, with `VehicleController`.

- Continuous sounds are looping `AudioSource`s, which must be children of the vehicle. In the Editor, a source outside the vehicle is ignored, with a Console warning.
- One-shot sounds (turbo dump, bumps, impacts, scratches) are `AudioClip`s, played from a pool of `AudioSource`s created at runtime.
- Every source and clip is optional: an empty one skips its sound.
- It enables [`processContacts`](vehicle-controller.md#processcontacts) on the `VehicleController` to receive its impacts.
- Hard and soft surfaces are told apart by the **Surface Type** of their entry in [GroundMaterialManager](ground-material-manager.md#ground-materials). Surfaces without a ground material are hard.

!!! example "Image: VehicleAudio Inspector"

    The VehicleAudio Inspector of a shipped vehicle, with Engine expanded and the other groups collapsed.

    `docs/img/components/vehicle-audio-inspector.png`

**Audio Clip Template** (`audioClipTemplate`)
:   `AudioSource` copied for the one-shot sounds, placed next to it. Empty: plain 3D sources are created under the vehicle.

## Engine

EVP has no engine or gearbox. The engine sound follows an rpm simulated from the spin rate of the drive wheels:

- Drive wheels rpm × **Wheels To Engine Ratio** gives the transmission rpm, spread over the simulated gears.
- First gear goes from **Idle Rpm** to **Gear Up Rpm**. The next gears go from **Gear Down Rpm** to **Gear Up Rpm**. The top gear goes on up to **Max Rpm**.
- Reverse is a single gear from **Idle Rpm**.

**Audio Source** (`engine.audioSource`)
:   Looping engine sound. Stops when the vehicle has no drive wheels.

**Idle Rpm** (`engine.idleRpm`)
:   rpm. Rpm at rest, and start of the first gear.

**Idle Pitch** (`engine.idlePitch`)
:   Pitch at **Idle Rpm**.

**Idle Volume** (`engine.idleVolume`)
:   Volume at **Idle Rpm**.

**Max Rpm** (`engine.maxRpm`)
:   rpm. Upper limit of the simulated rpm.

**Max Pitch** (`engine.maxPitch`)
:   Pitch at **Max Rpm**.

**Max Volume** (`engine.maxVolume`)
:   Volume at **Max Rpm**.

**Throttle Rpm Boost** (`engine.throttleRpmBoost`)
:   rpm. Added to the rpm of the pitch in proportion to the throttle input. Reverse input subtracts it.

**Throttle Volume Boost** (`engine.throttleVolumeBoost`)
:   Added to the volume at full throttle or reverse input.

**Wheels To Engine Ratio** (`engine.wheelsToEngineRatio`)
:   Transmission rpm per drive wheel rpm. Higher values raise the rpm and shift gears sooner at the same speed.

**Gears** (`engine.gears`)
:   Number of simulated forward gears. 1 for single-speed vehicles such as karts.

**Gear Down Rpm** (`engine.gearDownRpm`)
:   rpm. Start of the second and higher gears: the rpm right after shifting up.

**Gear Up Rpm** (`engine.gearUpRpm`)
:   rpm. Rpm where the simulated gearbox shifts up.

**Gear Up Rpm Rate** (`engine.gearUpRpmRate`)
:   1/s. How fast the rpm follows its target after shifting up.

**Gear Down Rpm Rate** (`engine.gearDownRpmRate`)
:   1/s. How fast the rpm follows its target after shifting down.

**Volume Change Rate Up** (`engine.volumeChangeRateUp`)
:   1/s. How fast the volume rises toward its target.

**Volume Change Rate Down** (`engine.volumeChangeRateDown`)
:   1/s. How fast the volume falls toward its target.

## Engine Extras

**Turbo Audio Source** (`engineExtras.turboAudioSource`)
:   Looping turbo sound, rising from **Turbo Min Rpm** to **Turbo Max Rpm**.

**Turbo Min Rpm** (`engineExtras.turboMinRpm`)
:   rpm. Engine rpm where the turbo sound starts.

**Turbo Max Rpm** (`engineExtras.turboMaxRpm`)
:   rpm. Engine rpm of the full turbo sound.

**Turbo Min Pitch** (`engineExtras.turboMinPitch`)
:   0 – 3. Pitch at **Turbo Min Rpm**.

**Turbo Max Pitch** (`engineExtras.turboMaxPitch`)
:   0 – 3. Pitch at **Turbo Max Rpm**.

**Turbo Max Volume** (`engineExtras.turboMaxVolume`)
:   0 – 1. Volume at **Turbo Max Rpm**. The volume starts from 0.

**Turbo Requires Throttle** (`engineExtras.turboRequiresThrottle`)
:   The turbo sound scales with the throttle input, and is silent off throttle.

**Turbo Dump Clip** (`engineExtras.turboDumpClip`)
:   One-shot played on an upshift or a quick throttle release, at the turbo source or the vehicle position.

**Turbo Dump Min Rpm** (`engineExtras.turboDumpMinRpm`)
:   rpm. Minimum engine rpm for a dump.

**Turbo Dump Min Interval** (`engineExtras.turboDumpMinInterval`)
:   s. Minimum time between dumps.

**Turbo Dump Min Throttle Time** (`engineExtras.turboDumpMinThrottleTime`)
:   s. Minimum time the throttle must have been held for a dump.

**Turbo Dump Volume** (`engineExtras.turboDumpVolume`)
:   Volume of the dump.

**Transmission Audio Source** (`engineExtras.transmissionAudioSource`)
:   Looping transmission whine, following the transmission rpm.

**Transmission Max Ratio** (`engineExtras.transmissionMaxRatio`)
:   0.1 – 1. Fraction of the top transmission rpm (**Max Rpm** × **Gears**) where the transmission sound reaches its maximum.

**Transmission Min Pitch** (`engineExtras.transmissionMinPitch`)
:   0 – 3. Pitch with the transmission at rest.

**Transmission Max Pitch** (`engineExtras.transmissionMaxPitch`)
:   0 – 3. Pitch at the maximum.

**Transmission Min Volume** (`engineExtras.transmissionMinVolume`)
:   0 – 1. Volume with the transmission at rest.

**Transmission Max Volume** (`engineExtras.transmissionMaxVolume`)
:   0 – 1. Volume at the maximum.

## Wheels

**Skid Audio Source** (`wheels.skidAudioSource`)
:   Looping tire squeal on hard surfaces. The intensity adds up over the wheels: one wheel at full slip gives the full sound.

**Skid Min Slip** (`wheels.skidMinSlip`)
:   m/s. Combined tire slip where the squeal starts.

**Skid Max Slip** (`wheels.skidMaxSlip`)
:   m/s. Combined tire slip of the full squeal.

**Skid Min Pitch** (`wheels.skidMinPitch`)
:   0 – 3. Pitch at **Skid Min Slip**.

**Skid Max Pitch** (`wheels.skidMaxPitch`)
:   0 – 3. Pitch at **Skid Max Slip**.

**Skid Max Volume** (`wheels.skidMaxVolume`)
:   0 – 1. Volume at **Skid Max Slip**. The volume starts from 0.

**Offroad Audio Source** (`wheels.offroadAudioSource`)
:   Looping rumble of the wheels on soft surfaces, following their mean speed over the surface.

**Offroad Min Speed** (`wheels.offroadMinSpeed`)
:   m/s. Speed of **Offroad Min Pitch** and **Offroad Min Volume**. Below it, pitch and volume fade toward 0.

**Offroad Max Speed** (`wheels.offroadMaxSpeed`)
:   m/s. Speed of **Offroad Max Pitch** and **Offroad Max Volume**.

**Offroad Min Pitch**, **Offroad Max Pitch** (`wheels.offroadMinPitch`, `wheels.offroadMaxPitch`)
:   0 – 3. Pitch at the minimum and maximum speeds.

**Offroad Min Volume**, **Offroad Max Volume** (`wheels.offroadMinVolume`, `wheels.offroadMaxVolume`)
:   0 – 1. Volume at the minimum and maximum speeds.

**Bump Audio Clip** (`wheels.bumpAudioClip`)
:   One-shot played at a wheel when its suspension force rises suddenly.

**Bump Min Force Delta** (`wheels.bumpMinForceDelta`)
:   N. Minimum rise of the suspension force in one physics step to play a bump.

**Bump Max Force Delta** (`wheels.bumpMaxForceDelta`)
:   N. Rise of the suspension force of the loudest bump.

**Bump Min Volume**, **Bump Max Volume** (`wheels.bumpMinVolume`, `wheels.bumpMaxVolume`)
:   0 – 1. Volume at the minimum and maximum force rise.

## Impacts

**Hard Impact Audio Clip** (`impacts.hardImpactAudioClip`)
:   One-shot for impacts against hard surfaces. Also used for soft surfaces when **Soft Impact Audio Clip** is empty.

**Soft Impact Audio Clip** (`impacts.softImpactAudioClip`)
:   One-shot for impacts against soft surfaces.

**Min Speed** (`impacts.minSpeed`)
:   m/s. Minimum contact speed to play an impact.

**Max Speed** (`impacts.maxSpeed`)
:   m/s. Contact speed of the loudest impact.

**Min Pitch**, **Max Pitch** (`impacts.minPitch`, `impacts.maxPitch`)
:   0 – 3. Pitch at the minimum and maximum speeds.

**Random Pitch** (`impacts.randomPitch`)
:   0 – 3. Random variation, ±, added to the pitch.

**Min Volume**, **Max Volume** (`impacts.minVolume`, `impacts.maxVolume`)
:   0 – 1. Volume at the minimum and maximum speeds.

**Random Volume** (`impacts.randomVolume`)
:   0 – 1. Random variation, ±, added to the volume.

## Drags

**Hard Drag Audio Source** (`drags.hardDragAudioSource`)
:   Looping sound of the body sliding on hard surfaces.

**Soft Drag Audio Source** (`drags.softDragAudioSource`)
:   Looping sound of the body sliding on soft surfaces.

**Min Speed** (`drags.minSpeed`)
:   m/s. Drag speed of **Min Pitch** and **Min Volume**. Below it, pitch and volume fade toward 0.

**Max Speed** (`drags.maxSpeed`)
:   m/s. Drag speed of **Max Pitch** and **Max Volume**.

**Min Pitch**, **Max Pitch** (`drags.minPitch`, `drags.maxPitch`)
:   0 – 3. Pitch at the minimum and maximum speeds.

**Min Volume**, **Max Volume** (`drags.minVolume`, `drags.maxVolume`)
:   0 – 1. Volume at the minimum and maximum speeds.

**Scratch Audio Clip** (`drags.scratchAudioClip`)
:   One-shot played at random while the body slides on hard surfaces.

**Scratch Random Threshold** (`drags.scratchRandomThreshold`)
:   Chance of a scratch on each frame of sliding.

**Scratch Min Speed** (`drags.scratchMinSpeed`)
:   m/s. Minimum drag speed for scratches.

**Scratch Min Interval** (`drags.scratchMinInterval`)
:   s. Minimum time between scratches.

**Scratch Min Pitch**, **Scratch Max Pitch** (`drags.scratchMinPitch`, `drags.scratchMaxPitch`)
:   0 – 3. Range of the random pitch.

**Scratch Min Volume**, **Scratch Max Volume** (`drags.scratchMinVolume`, `drags.scratchMaxVolume`)
:   0 – 1. Range of the random volume.

## Wind

**Wind Audio Source** (`wind.windAudioSource`)
:   Looping wind sound, following the speed of the vehicle.

**Min Speed** (`wind.minSpeed`)
:   m/s. Speed where the wind starts.

**Max Speed** (`wind.maxSpeed`)
:   m/s. Speed of the full wind.

**Min Pitch**, **Max Pitch** (`wind.minPitch`, `wind.maxPitch`)
:   0 – 3. Pitch at the minimum and maximum speeds.

**Max Volume** (`wind.maxVolume`)
:   0 – 1. Volume at **Max Speed**. The volume starts from 0.

## Guides

- [Vehicle audio](../guides/effects/audio.md)
- [Ground materials](../guides/effects/ground-materials.md)

## API

The fields from [`skidRatioChangeRate`](#skidratiochangerate) to [`wheelsRpmChangeRateLimit`](#wheelsrpmchangeratelimit) aren't shown in the Inspector nor saved. Set them from a script.

`simulatedGear` { #simulatedgear }
:   `int`, read-only. Simulated gear of the engine sound: 0 at rest, −1 in reverse, 1 to **Gears** forward.

`simulatedEngineRpm` { #simulatedenginerpm }
:   `float`, read-only. rpm. Simulated engine rpm, without **Throttle Rpm Boost**.

`skidRatioChangeRate` { #skidratiochangerate }
:   `float`. 1/s. How fast the skid intensity follows the tire slip.

`offroadSpeedChangeRate` { #offroadspeedchangerate }
:   `float`. 1/s. How fast the offroad speed follows the wheels.

`offroadCutoutSpeed` { #offroadcutoutspeed }
:   `float`. m/s. Below this speed the offroad sound stops.

`dragCutoutSpeed` { #dragcutoutspeed }
:   `float`. m/s. Below this speed the drag sounds stop.

`turboRatioChangeRate` { #turboratiochangerate }
:   `float`. 1/s. How fast the turbo intensity follows the rpm.

`wheelsRpmChangeRateLimit` { #wheelsrpmchangeratelimit }
:   `float`. rpm/s. Maximum rate of change of the drive wheels rpm used by the engine sound.

### `Engine` { #engine-type }

Serializable class of [Engine](#engine), the type of `engine`: `audioSource`, `idleRpm`, `idlePitch`, `idleVolume`, `maxRpm`, `maxPitch`, `maxVolume`, `throttleRpmBoost`, `throttleVolumeBoost`, `wheelsToEngineRatio`, `gears`, `gearDownRpm`, `gearUpRpm`, `gearUpRpmRate`, `gearDownRpmRate`, `volumeChangeRateUp`, `volumeChangeRateDown`.

### `EngineExtras`

Serializable class of [Engine Extras](#engine-extras), the type of `engineExtras`: `turboAudioSource`, `turboMinRpm`, `turboMaxRpm`, `turboMinPitch`, `turboMaxPitch`, `turboMaxVolume`, `turboRequiresThrottle`, `turboDumpClip`, `turboDumpMinRpm`, `turboDumpMinInterval`, `turboDumpMinThrottleTime`, `turboDumpVolume`, `transmissionAudioSource`, `transmissionMaxRatio`, `transmissionMinPitch`, `transmissionMaxPitch`, `transmissionMinVolume`, `transmissionMaxVolume`.

### `Wheels` { #wheels-type }

Serializable class of [Wheels](#wheels), the type of `wheels`: `skidAudioSource`, `skidMinSlip`, `skidMaxSlip`, `skidMinPitch`, `skidMaxPitch`, `skidMaxVolume`, `offroadAudioSource`, `offroadMinSpeed`, `offroadMaxSpeed`, `offroadMinPitch`, `offroadMaxPitch`, `offroadMinVolume`, `offroadMaxVolume`, `bumpAudioClip`, `bumpMinForceDelta`, `bumpMaxForceDelta`, `bumpMinVolume`, `bumpMaxVolume`.

### `Impacts` { #impacts-type }

Serializable class of [Impacts](#impacts), the type of `impacts`: `hardImpactAudioClip`, `softImpactAudioClip`, `minSpeed`, `maxSpeed`, `minPitch`, `maxPitch`, `randomPitch`, `minVolume`, `maxVolume`, `randomVolume`.

### `Drags` { #drags-type }

Serializable class of [Drags](#drags), the type of `drags`: `hardDragAudioSource`, `softDragAudioSource`, `minSpeed`, `maxSpeed`, `minPitch`, `maxPitch`, `minVolume`, `maxVolume`, `scratchAudioClip`, `scratchRandomThreshold`, `scratchMinSpeed`, `scratchMinInterval`, `scratchMinPitch`, `scratchMaxPitch`, `scratchMinVolume`, `scratchMaxVolume`.

### `Wind` { #wind-type }

Serializable class of [Wind](#wind), the type of `wind`: `windAudioSource`, `minSpeed`, `maxSpeed`, `minPitch`, `maxPitch`, `maxVolume`.
