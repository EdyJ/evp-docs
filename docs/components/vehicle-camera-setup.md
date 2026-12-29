# VehicleCameraSetup

Gives `VehicleCameraController` the views and framing that fit a vehicle: the onboard view, the onboard rear view, the focus point, and the chase and orbit distances. Goes on the vehicle root, the transform the camera targets.

A target without `VehicleCameraSetup` uses the controller's [Vehicle Defaults](vehicle-camera-controller.md#vehicle-defaults), which hold the same [Settings](#settings).

!!! example "Image: VehicleCameraSetup Inspector"

    The VehicleCameraSetup Inspector of a shipped vehicle, with Settings expanded.

    `docs/img/components/vehicle-camera-setup-inspector.png`

**Onboard View** (`onboardView`)
:   Position and orientation of the camera in [Onboard](vehicle-camera-controller.md#onboard) mode. Empty: the vehicle transform.

**Onboard Rear View** (`onboardRearView`)
:   Position and orientation of the camera in Onboard mode while [Look Back](vehicle-camera-controller.md#input-actions) is held. Empty: see **Turn Onboard View**.

**Focus Point** (`focusPoint`)
:   What the camera aims at and orbits around. Empty: the center of mass.

## Settings

**Chase Distance** (`settings.chaseDistance`)
:   m. Distance from the camera to the vehicle in [Chase](vehicle-camera-controller.md#chase) mode. Also the starting distance in [Orbit](vehicle-camera-controller.md#orbit) mode.

**Chase Height** (`settings.chaseHeight`)
:   m. Height of the camera above the focus point in Chase mode.

**Chase Damping** (`settings.chaseDamping`)
:   How fast the camera rotates behind the vehicle in Chase mode. Higher values follow the vehicle more tightly. Also how fast the Chase look-around follows the look inputs.

**Orbit Min Distance** (`settings.orbitMinDistance`)
:   m. Minimum distance from the camera to the focus point in Orbit mode. Raise it for large vehicles, so the camera stays outside the body.

**Orbit Min Angle** (`settings.orbitMinAngle`)
:   Degrees. Minimum vertical angle in Orbit mode. Negative values allow looking from below the focus point.

**Turn Onboard View** (`settings.turnOnboardView`)
:   While Look Back is held and **Onboard Rear View** is empty, turns the onboard view 180° around its up axis. See [Look back in Onboard](../guides/camera/vehicle-views.md#look-back-in-onboard).

## Guides

- [Per-vehicle views](../guides/camera/vehicle-views.md)
- [Camera modes](../guides/camera/camera-modes.md)

## API

### `Settings` { #settings-type }

Serializable class of [Settings](#settings), and of the controller's [Vehicle Defaults](vehicle-camera-controller.md#vehicle-defaults): `chaseDistance`, `chaseHeight`, `chaseDamping`, `orbitMinDistance`, `orbitMinAngle`, `turnOnboardView`.
