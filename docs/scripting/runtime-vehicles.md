# Create vehicles at runtime

Spawn vehicles from prefabs, or build them from scratch in a script. `VehicleController` reads part of its setup only when it's enabled, so the order of the steps matters.

## From a prefab

Instantiate a vehicle prefab as any other prefab. Changes to the settings of its components apply at once. Changes to what the controller reads only when it's enabled need the controller disabled and enabled again: see [What the controller reads when enabled](#what-the-controller-reads-when-enabled).

## From scratch

Build the vehicle with its root GameObject inactive, and activate it when it's complete:

```mermaid
graph LR
  Create["Create the root<br/>SetActive(false)"] --> Build["Add the children<br/>and components"]
  Build --> Configure["Configure them:<br/>wheels, WheelColliders"]
  Configure --> Activate["SetActive(true)"]
  Activate --> Enable["The components are enabled<br/>with the complete setup"]
```

1. Create the root GameObject and deactivate it with `SetActive(false)`.
2. Add the child GameObjects and the components: the `Rigidbody`, the body colliders, one `WheelCollider` per wheel, the `VehicleController` and the add-ons.
3. Configure the components and their references. Fill **Wheels** of the `VehicleController` with one element per `WheelCollider`.
4. Activate the root with `SetActive(true)`.

This script builds a box on four wheels, with no visual wheels, at its own position:

```cs title="VehicleBuilder.cs"
using UnityEngine;
using EVP;

public class VehicleBuilder : MonoBehaviour
	{
	public float mass = 1000.0f;							// kg
	public Vector3 bodySize = new Vector3(1.8f, 0.6f, 4.0f);	// m
	public float wheelbase = 2.6f;						// m
	public float track = 1.6f;							// m
	public float wheelRadius = 0.35f;					// m


	void Start ()
		{
		Build(transform.position, transform.rotation);
		}


	public VehicleController Build (Vector3 position, Quaternion rotation)
		{
		// Create the root inactive: no component is enabled until the vehicle is complete

		GameObject root = new GameObject("Runtime Vehicle");
		root.SetActive(false);
		root.transform.SetPositionAndRotation(position, rotation);

		// Body: a box mesh with its collider, above the wheel centers

		GameObject body = GameObject.CreatePrimitive(PrimitiveType.Cube);
		body.transform.SetParent(root.transform, false);
		body.transform.localPosition = new Vector3(0.0f, bodySize.y * 0.5f, 0.0f);
		body.transform.localScale = bodySize;

		root.AddComponent<Rigidbody>().mass = mass;

		// Wheels: front wheels steer, rear wheels drive and take the handbrake

		VehicleController vehicle = root.AddComponent<VehicleController>();
		vehicle.wheels = new Wheel[]
			{
			CreateWheel(root, "Wheel FL", -track * 0.5f, wheelbase * 0.5f, true),
			CreateWheel(root, "Wheel FR", track * 0.5f, wheelbase * 0.5f, true),
			CreateWheel(root, "Wheel RL", -track * 0.5f, -wheelbase * 0.5f, false),
			CreateWheel(root, "Wheel RR", track * 0.5f, -wheelbase * 0.5f, false),
			};

		// Activate: the controller is enabled with its wheels configured

		root.SetActive(true);
		return vehicle;
		}


	Wheel CreateWheel (GameObject root, string name, float x, float z, bool front)
		{
		GameObject wheelObject = new GameObject(name);
		wheelObject.transform.SetParent(root.transform, false);
		wheelObject.transform.localPosition = new Vector3(x, 0.0f, z);

		WheelCollider wheelCollider = wheelObject.AddComponent<WheelCollider>();
		wheelCollider.radius = wheelRadius;
		wheelCollider.suspensionDistance = 0.2f;

		JointSpring spring = wheelCollider.suspensionSpring;
		spring.spring = 35000.0f;
		spring.damper = 3500.0f;
		wheelCollider.suspensionSpring = spring;

		Wheel wheel = new Wheel();
		wheel.wheelCollider = wheelCollider;
		wheel.steer = front;
		wheel.drive = !front;
		wheel.brake = true;
		wheel.handbrake = !front;
		return wheel;
		}
	}
```

The vehicle stands on its wheels with no driver. Add a driver to it: a script that writes its inputs ([Drive a vehicle from code](drive-from-code.md#write-the-inputs)), or a `VehicleInput` with its input actions assigned from your script.

## What the controller reads when enabled

`VehicleController` reads these when it's enabled, and ignores their changes until it's disabled and enabled again:

- The elements of **Wheels** and their **Wheel Collider**.
- The positions of the `WheelCollider`s, which make the front and rear wheels and the axles.
- The colliders of the vehicle, which its raycasts ignore.
- The [GroundMaterialManager](../components/ground-material-manager.md) of the scene.

The **Steer**, **Drive**, **Brake** and **Handbrake** flags of the wheels and the other settings apply on the next physics step. With **Disallow Runtime Changes** on, the mass, the center of mass and the suspension also wait for the controller to be enabled again: see [Optimization & Debug](../components/vehicle-controller.md#optimization-and-debug).

To change what the controller reads when enabled:

```cs
vehicle.enabled = false;
// Change the wheels
vehicle.enabled = true;
```

## See also

- [Create a vehicle from a 3D model](../guides/vehicles/create-vehicle.md)
- [VehicleController](../components/vehicle-controller.md)
