# Per-vehicle views

`VehicleCameraSetup` on the vehicle root gives the camera the views and distances that fit that vehicle: the onboard view, the point to aim at, and the Chase and Orbit framing. The package vehicles have it. Add it to every vehicle you create.

```mermaid
graph LR
  Target[Camera target] --> Has{VehicleCameraSetup?}
  Has -- yes --> Setup[Its Settings, Onboard View, Onboard Rear View, Focus Point]
  Has -- no --> Defaults[Vehicle Defaults of VehicleCameraController; vehicle transform; center of mass]
```

Without it, the camera takes the settings from the **Vehicle Defaults** group of `VehicleCameraController`, uses the vehicle transform as the onboard view, and aims at the center of mass.

## Onboard view

1. Select the vehicle root (the GameObject with `VehicleController`) and add **VehicleCameraSetup**.
2. Create an empty child of the vehicle and name it `Onboard View`.
3. Place it at the driver's eyes, or above the hood, with Z forward and Y up.
4. Drag it onto **Onboard View**.
5. Enter Play mode and press <kbd>F1</kbd>.

!!! example "Image: Onboard view in the hierarchy"

    The Sport Coupe hierarchy with its `Onboard View` child selected, its gizmo at the driver's head in the Scene view, and the VehicleCameraSetup Inspector with Onboard View assigned.

    `docs/img/guides/onboard-view-transform.png`

If the view shows the inside of the body, move **Onboard View** or lower the near clipping plane of the camera in the `Camera Controller`.

## Look back in Onboard

Choose one:

- **Onboard Rear View**: a second transform, used while Look Back is held. Place it like the onboard view, facing backward. The L200 vehicles use it.
- **Turn Onboard View** (in **Settings**): turns the onboard view 180° while Look Back is held, when **Onboard Rear View** is empty. The Sport Coupe vehicles and the Bus use it.

With neither, Look Back does nothing in Onboard.

## Focus point

**Focus Point** is the transform the camera aims at and orbits around. Empty uses the center of mass of the rigidbody. Assign a child transform to aim at another point of the vehicle.

## Chase and Orbit framing

**Settings** holds the framing of this vehicle. **Vehicle Defaults** in `VehicleCameraController` has the same fields, for targets without `VehicleCameraSetup`.

**Chase Distance**
:   m. Distance from the camera to the vehicle in Chase. Also the starting distance in Orbit. Default 10.

**Chase Height**
:   m. Height of the camera above the focus point in Chase. Default 3.5.

**Chase Damping**
:   How fast the camera rotates behind the vehicle in Chase, and the smoothing of its look-around. Higher follows more tightly. Default 3.

**Orbit Min Distance**
:   m. Closest orbit distance. Default 3.8.

**Orbit Min Angle**
:   Degrees. Lowest orbit angle. Negative values allow looking from below the focus point. Default 0.

**Turn Onboard View**
:   See [Look back in Onboard](#look-back-in-onboard).

- Closer and lower Chase camera: lower **Chase Distance** and **Chase Height**. The Sport Coupe uses 5 and 1.7.
- Buses and trucks: raise **Chase Distance**, **Chase Height** and **Orbit Min Distance**, so the camera frames the whole vehicle and stays out of its body.

## See also

- [Camera modes](camera-modes.md)
- [VehicleCameraSetup](../../components/vehicle-camera-setup.md)
- [Create a vehicle from a 3D model](../vehicles/create-vehicle.md)
