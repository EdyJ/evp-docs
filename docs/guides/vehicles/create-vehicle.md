# Create a vehicle from a 3D model

Turn your own model into a drivable vehicle: a `Rigidbody` and `VehicleController` on the root, one `WheelCollider` per wheel, and the wheels described in the **Wheels** list.

```mermaid
graph TD
  Root["Vehicle root<br/>Rigidbody, VehicleController, VehicleInput"]
  Root --> Body["Body meshes"]
  Root --> Colliders["Body colliders<br/>convex MeshCollider or BoxColliders"]
  Root --> WheelColliders["WheelColliders"]
  WheelColliders --> WC["One WheelCollider per wheel"]
  Root --> Wheels["Wheel meshes"]
  Wheels --> W["One object per wheel,<br/>pivot at the wheel center"]
```

<iframe src="https://www.youtube-nocookie.com/embed/8stasJIfx6I" title="Edy's Vehicle Physics for Unity - Asset store quick start tutorial" style="width: 100%; aspect-ratio: 16 / 9; border: 0;" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>

## Model requirements

- Z forward, Y up, real-world size in meters.
- Each wheel is a separate object with its pivot at the wheel center. Wheels merged into the body mesh don't spin or steer.
- Scale 1 on the root and on the `WheelCollider` objects, including their parents. See [Scaled vehicles](#scaled-vehicles).
- Meshes deformed by `VehicleDamage` have **Read/Write** enabled in their import settings: the component reads and writes their vertices. See [Read/Write](../effects/damage.md#readwrite).

!!! example "Image: Wheel pivot"

    A wheel mesh selected in the Scene view, with its pivot at the wheel center and its local X axis along the axle.

    `docs/img/guides/wheel-pivot.png`

## Body, mass and colliders

1. Add a **Rigidbody** to the root. Set **Mass** in kg (1000 – 1200 kg in the shipped cars, 13500 kg in the bus), **Interpolate** to **Interpolate**, and leave the damping at 0.
2. Add the body colliders: a convex `MeshCollider` on a simplified body mesh, or a few `BoxCollider`s. Keep them above the bottom of the wheels, and don't put colliders on the wheel meshes.
3. Assign the physics material `CarBody` (`Assets/EVP6/Physics Materials`) to the body colliders.
4. Add `VehicleController` to the root. It sets the center of mass of the rigidbody: see [Center of mass](#center-of-mass).

## WheelColliders

1. Create an empty child of the root, `WheelColliders`, and one child of it per wheel with a **Wheel Collider** component. Keep them out of the wheel meshes' hierarchy: `VehicleController` moves the wheel meshes.
2. Orient each one like the vehicle (Y up, Z forward), with the wheel center at the middle of the suspension travel.
3. Set on each one:
    - **Radius**: m, the wheel radius.
    - **Suspension Distance**: m, the suspension travel. 0.2 – 0.35 m in the shipped vehicles.
    - **Spring** and **Damper** under **Suspension Spring**: see [Suspension and weight transfer](../handling/suspension.md).
    - **Mass** 20 and **Force App Point Distance** 0, as in the shipped vehicles.

Leave the friction curves and **Target Position** as they are: `VehicleController` overrides them and computes the tire forces itself.

## Wheels list

Add one element per wheel to the **Wheels** list of `VehicleController`:

**Wheel Collider**
:   The `WheelCollider` of the wheel. Required.

**Wheel Transform**
:   The visual wheel. `VehicleController` moves it with the suspension, steers it and spins it.

**Caliper Transform**
:   A visual part that follows the wheel and steers without spinning: brake caliper, mudguard. The wheel is its sibling or its child, never its parent.

**Steer**
:   The wheel steers. Wheels behind the middle of the vehicle steer in the opposite direction.

**Drive**
:   The wheel receives drive force.

**Brake**
:   The wheel brakes with the brake input. On by default.

**Handbrake**
:   The wheel brakes with the handbrake input.

| Layout | Steer | Drive | Handbrake |
|---|---|---|---|
| Rear-wheel drive | front | rear | rear |
| Front-wheel drive | front | front | rear |
| All-wheel drive | front | all | rear |

The order of the list is free: front and rear wheels are told apart by their position along the vehicle's Z axis.

## Adjust WheelColliders to their meshes

With **Wheel Collider** and **Wheel Transform** assigned in every element, and **Suspension Distance** set:

1. Open the context menu of the `VehicleController` component: right-click its header in the Inspector.
2. Choose **Adjust WheelColliders to their meshes**.

For each wheel, the `WheelCollider` takes the rotation of the wheel transform and its position raised by half the **Suspension Distance**, and **Radius** is set from the vertical size of the wheel meshes. The wheel transform must be aligned with the vehicle. The Console warns "The Wheel mesh might not be a correct wheel" when the meshes are not round along their Y and Z axes: set **Radius** by hand then.

!!! example "Image: WheelCollider matched to the tire"

    Scene view of a rear wheel with the WheelCollider gizmo circle matching the tire outline.

    `docs/img/guides/wheel-collider-gizmo.png`

## Wheel visuals

Every frame, `VehicleController` replaces the rotation of each **Wheel Transform** with the rotation of its `WheelCollider`, turned by the steer angle around Y and by the wheel spin around X.

- The local X axis of the wheel object is the axle, and its rotation matches the vehicle's. Otherwise the wheels turn sideways when Play mode starts.
- For an imported wheel with other axes, create an empty GameObject at the wheel center, aligned with the vehicle, make the wheel mesh its child, and assign the empty as **Wheel Transform**.
- A wheel that spins backwards: set [`invertVisualWheelSpinDirection`](../../components/vehicle-controller.md#invertvisualwheelspindirection) from a script.

## Center of mass

The **Center of Mass** group of `VehicleController` sets it:

- **Mode** Parametric (default):
    - **Position**: 0.1 – 0.9. Longitudinal position between the rear (0) and the front (1) axle. 0.39 – 0.7 in the shipped vehicles.
    - **Height**: m. Height relative to the average center of the `WheelCollider`s. -0.12 – 0.54 in the shipped vehicles. Lower it when the vehicle rolls over.
- **Mode** Transform: **Transform** is a child placed at the center of mass. The context menu **Convert Center of Mass from Transform to Parametric** turns it into **Position** and **Height**.

With Gizmos enabled, the Scene view draws the parametric center of mass as a white cross, over a green line joining the front and rear axles.

!!! example "Image: VehicleController gizmos"

    Scene view of a vehicle seen from the side, with the green axle frame and the white cross of the center of mass.

    `docs/img/guides/center-of-mass-gizmo.png`

## Input and optional components

1. Add `VehicleInput` to the root. If its Inspector shows "Some input actions are empty", click **Assign default actions**.
2. Add a camera, as in [Add a vehicle to a scene](../../get-started/add-vehicle.md#add-the-vehicle).
3. Add the optional components you need:

    | Component | Adds | Guide |
    |---|---|---|
    | `VehicleCameraSetup` | Onboard view and per-vehicle camera distances | [Per-vehicle views](../camera/vehicle-views.md) |
    | `VehicleTireEffects` | Tire marks and smoke | [Tire marks and smoke](../effects/tire-marks-smoke.md) |
    | `VehicleAudio` | Engine, tires, impacts, wind | [Vehicle audio](../effects/audio.md) |
    | `VehicleDamage` | Mesh deformation on impacts | [Damage and repair](../effects/damage.md) |
    | `VehicleVisualEffects` | Steering wheel and brake lights | [Brake lights, steering wheel and nitro](../effects/lights-steering-nitro.md) |
    | `VehicleNitro` | Nitro boost | [Brake lights, steering wheel and nitro](../effects/lights-steering-nitro.md) |

4. Drag the root to a folder outside `Assets/EVP6` to save it as a prefab.

## Check the result

Enter Play mode. The vehicle rests level on its wheels, the wheels roll forward when it moves forward, and the front wheels steer left with left steering.

`VehicleController` disables itself and logs the reason when the rig is incomplete:

- "The wheels property is empty": fill the **Wheels** list.
- "A WheelCollider is missing in the list of wheels": an element has no **Wheel Collider**.

The warning "caliper (…) should not be child of wheel" means a **Caliper Transform** is a child of its **Wheel Transform**.

Next: tune the handling, starting from [Tuning basics](../handling/tuning-basics.md). For a truck with a trailer, see [Trucks and trailers](trailers.md).

## Scaled vehicles

A scale other than 1 on the `Rigidbody` or the `WheelCollider`s, including their parent GameObjects, is not supported: it causes unpredictable physics behavior.

Scale the mesh GameObjects only. Then fit the `WheelCollider`s to the new wheel positions and sizes: **Radius**, **Suspension Distance**, and the [Adjust WheelColliders to their meshes](#adjust-wheelcolliders-to-their-meshes) context menu.
