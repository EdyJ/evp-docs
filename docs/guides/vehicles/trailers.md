# Trucks and trailers

Pull a semi-trailer with a truck: two vehicles, each with its own `VehicleController`, joined by a `ConfigurableJoint` at the fifth wheel. The trailer only brakes.

```mermaid
graph LR
  Truck["Truck<br/>VehicleController, VehicleInput"] -- "ConfigurableJoint<br/>anchor at the fifth wheel" --- Trailer["Trailer<br/>VehicleController, TrailerBrakes"]
```

## Build the vehicles

1. Build the truck and the trailer as two vehicles, each with its `Rigidbody` and `VehicleController`: see [Create a vehicle from a 3D model](create-vehicle.md).
2. Configure the trailer's `VehicleController`:
    - Clear **Steer** and **Drive** in every element of [Wheels](../../components/vehicle-controller.md#wheels). Keep **Brake**.
    - Turn off **Traction Control**, **Brake Assist**, **Steering Limit** and **Steering Assist**, in [Driving Aids](../../components/vehicle-controller.md#driving-aids).
3. Don't add `VehicleInput` or `VehicleAudio` to the trailer.
4. Place the trailer behind the truck with its fifth-wheel point on the truck's. Leave a gap between the colliders of both vehicles at the articulation, wide enough for regular turns: the colliders shouldn't touch while driving normally.

!!! note "Single-axle trailers"

    When all the wheels share one axle, `VehicleController` treats them as front wheels, and a Parametric center of mass sits on the axle. Set **Mode** to Transform in [Center of Mass](../../components/vehicle-controller.md#center-of-mass) and place the center of mass ahead of the axle, toward the fifth wheel.

## Add the joint

Add a **Configurable Joint** to the trailer:

**Connected Body**
:   The truck's `Rigidbody`.

**Anchor**
:   m. The fifth-wheel point in the trailer's local space. Keep **Auto Configure Connected Anchor** on: the connected anchor takes the same point on the truck.

**X Motion**, **Y Motion**, **Z Motion**
:   Locked.

**Angular X Motion**
:   Free. Pitch.

**Angular Y Motion**
:   Free. Yaw.

**Angular Z Motion**
:   Locked. Roll.

**Enable Collision**
:   On. The collisions between the truck and the trailer keep their bodies from overlapping in sharp turns.

Leave **Axis** and **Secondary Axis** at their defaults.

!!! example "Image: ConfigurableJoint Inspector"

    The trailer's Configurable Joint Inspector with Connected Body, Anchor, the motion settings and Enable Collision above.

    `docs/img/guides/trailer-configurable-joint.png`

## Brake the trailer

Add this script to the trailer and assign the truck's `VehicleController` to **Truck**. It copies the truck's brake input to the trailer every physics step.

```cs title="TrailerBrakes.cs"
using UnityEngine;
using EVP;

[RequireComponent(typeof(VehicleController))]
public class TrailerBrakes : MonoBehaviour
	{
	public VehicleController truck;

	VehicleController m_vehicle;


	void OnEnable ()
		{
		m_vehicle = GetComponent<VehicleController>();
		}


	void FixedUpdate ()
		{
		if (truck == null) return;

		m_vehicle.brakeInput = truck.brakeInput;
		}
	}
```

Enter Play mode and drive the truck. The trailer follows it through turns and brakes with it.

## Example: an articulated bus

Two `Bus` prefabs from `Assets/EVP6/Prefabs/Vehicles` make an articulated bus. On the rear one:

- Disable the **Wheel Collider** components of the two front wheels. `VehicleController` hides the visual wheels of disabled `WheelCollider`s.
- **Position** in [Center of Mass](../../components/vehicle-controller.md#center-of-mass): 0.2, so most of the trailer's weight rests on its own wheels.
- Disable its `VehicleInput` and `VehicleAudio`, apply the settings above, and add `TrailerBrakes`.
- Joint **Anchor**: (0, 1, 6.95), 1.1 m ahead of the body. Place the trailer 13.8 m behind the truck, so the anchor lies 1.1 m behind the truck's body.

The 2.2 m gap keeps the bodies apart up to about 60° between truck and trailer. In sharper turns, the bodies collide.
