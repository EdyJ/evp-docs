# Many vehicles and performance

Keep the cost of many vehicles low, on mobile and in crowded scenes. The vehicle physics is lightweight. The visual effects cost the most, tire marks and smoke first: give them a budget, and turn off what distant vehicles don't need.

## Tire marks and smoke

- The tire marks of each ground material are drawn by one [TireMarksRenderer](../../components/tire-marks-renderer.md), shared by all the vehicles. Its **Max Marks** is the budget of marks for all of them. Only the new and the fading marks are sent to the GPU on each frame.
- The smoke and dust come from one [TireParticleEmitter](../../components/tire-particle-emitter.md) per ground material. Lower its **Emission Rate** and **Max Lifetime**.
- Disable [VehicleTireEffects](../../components/vehicle-tire-effects.md) on the vehicles that don't need marks or smoke.

See [Tire marks and smoke](../../guides/effects/tire-marks-smoke.md#performance) for the settings.

## Add-ons of distant vehicles

Disable the add-ons that only matter near the camera. This script disables the components in **Add Ons** while the vehicle is farther than **Effects Distance** from the main camera, and enables them again when it comes closer:

```cs title="VehicleLod.cs"
using UnityEngine;
using EVP;

public class VehicleLod : MonoBehaviour
	{
	public float effectsDistance = 60.0f;		// m. Farther from the main camera, the add-ons are disabled
	public Behaviour[] addOns = new Behaviour[0];

	bool m_near = true;


	void OnEnable ()
		{
		SetAddOns(true);
		}


	void Update ()
		{
		Camera mainCamera = Camera.main;
		if (mainCamera == null) return;

		float sqrDistance = (mainCamera.transform.position - transform.position).sqrMagnitude;
		bool near = sqrDistance < effectsDistance * effectsDistance;

		if (near != m_near) SetAddOns(near);
		}


	void SetAddOns (bool near)
		{
		foreach (Behaviour addOn in addOns)
			{
			if (addOn != null) addOn.enabled = near;
			}

		m_near = near;
		}
	}
```

Assign to **Add Ons** the `VehicleAudio`, `VehicleTireEffects` and `VehicleVisualEffects` of the vehicle.

- Don't add `VehicleDamage`: disabling it repairs the vehicle.
- `VehicleAudio` and `VehicleDamage` turn on [`processContacts`](../../components/vehicle-controller.md#processcontacts) and leave it on when disabled. On a vehicle where neither is enabled and no script uses impacts, set it to `false` to skip the processing of its collisions.

## Vehicles out of play

- [RigidbodyPause](../../components/rigidbody-pause.md) freezes a vehicle: its `Rigidbody` turns kinematic, and its `VehicleController` and `WheelCollider`s are disabled. Set `pause` to `true` on parked or far-away vehicles, and back to `false` to resume them with their velocity.
- Deactivate the GameObject of a vehicle that won't come back into play soon.

## Controller settings

In the [Advanced Settings](../../components/vehicle-controller.md#advanced-settings) of `VehicleController`:

- **Disallow Runtime Changes**: skips the update of the center of mass and the suspension on every physics step. Turn it on when they don't change at runtime.
- **Wheel Position Mode** Fast skips the raycast of each wheel on each frame. With **Wheel Update Rate** OnFixedUpdate, the wheel meshes are updated on the physics steps only.

## See also

- [Tire marks and smoke](../../guides/effects/tire-marks-smoke.md)
- [Several vehicles](../../get-started/multiple-vehicles.md)
