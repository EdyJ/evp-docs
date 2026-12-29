# Impacts, damage and vehicle health

React to the collisions of a vehicle, read its damage, repair it, and build a health system on top.

## Impacts

`VehicleController` turns the collisions of the vehicle body into impacts and drags, and reports the impacts through the [`onImpact`](../components/vehicle-controller.md#onimpact) delegate:

1. Set [`processContacts`](../components/vehicle-controller.md#processcontacts) to `true`. `VehicleAudio` and `VehicleDamage` set it; a vehicle without them reports no impacts until a script sets it.
2. Add your handler to `onImpact` in `OnEnable`, and remove it in `OnDisable`.
3. In the handler, [`VehicleController.current`](../components/vehicle-controller.md#current) is the vehicle that sent the call. Read the impact from it: [`localImpactPosition`](../components/vehicle-controller.md#localimpactposition), [`localImpactVelocity`](../components/vehicle-controller.md#localimpactvelocity) and [`isHardImpact`](../components/vehicle-controller.md#ishardimpact).

The impact values are valid inside the handler only. Outside it, `localImpactPosition` and `localImpactVelocity` return the running sums of the impacts accumulated since the last call, not zero.

The impacts within [`impactInterval`](../components/vehicle-controller.md#impactinterval) are averaged into a single call. [`impactMinSpeed`](../components/vehicle-controller.md#impactminspeed) and [`impactThreeshold`](../components/vehicle-controller.md#impactthreeshold) decide which contacts are impacts. These fields aren't in the Inspector: set them from a script.

```cs title="ImpactLogger.cs"
using UnityEngine;
using EVP;

[RequireComponent(typeof(VehicleController))]
public class ImpactLogger : MonoBehaviour
	{
	VehicleController m_vehicle;


	void OnEnable ()
		{
		m_vehicle = GetComponent<VehicleController>();
		m_vehicle.processContacts = true;
		m_vehicle.onImpact += OnImpact;
		}


	void OnDisable ()
		{
		m_vehicle.onImpact -= OnImpact;
		}


	void OnImpact ()
		{
		VehicleController vehicle = VehicleController.current;

		Vector3 position = vehicle.cachedTransform.TransformPoint(vehicle.localImpactPosition);
		float impactSpeed = vehicle.localImpactVelocity.magnitude;
		string surface = vehicle.isHardImpact? "hard" : "soft";

		Debug.Log($"{vehicle.name}: impact at {position}, {impactSpeed:0.0} m/s, {surface} surface");
		}
	}
```

Driving into a wall logs one line per hit.

The body scraping along a surface is a drag, not an impact. Read it at any time from [`localDragPosition`](../components/vehicle-controller.md#localdragposition), [`localDragVelocity`](../components/vehicle-controller.md#localdragvelocity) and [`isHardDrag`](../components/vehicle-controller.md#isharddrag).

## Damage and repair

[VehicleDamage](../components/vehicle-damage.md) deforms the vehicle on each impact. Scripts read how much with three damage levels: [`meshDamage`](../components/vehicle-damage.md#meshdamage), [`colliderDamage`](../components/vehicle-damage.md#colliderdamage) and [`nodeDamage`](../components/vehicle-damage.md#nodedamage). `meshDamage` and `nodeDamage` grow with each impact; `colliderDamage` measures the last impact. They are levels, not percentages.

- [`Repair()`](../components/vehicle-damage.md#repair) repairs gradually; [`isRepairing`](../components/vehicle-damage.md#isrepairing) is `true` meanwhile.
- [`RepairImmediate()`](../components/vehicle-damage.md#repairimmediate) repairs at once.
- Disabling `VehicleDamage` also restores the vehicle.

The damage levels return to 0 when a repair completes.

## Vehicle health

EVP has no health value: build one on top of the damage levels. This script wrecks the vehicle when **Max Damage** is reached: it takes the control from the player and keeps the vehicle braked. When the damage returns to 0 after a repair, the player gets the control back.

```cs title="VehicleHealth.cs"
using UnityEngine;
using EVP;

[RequireComponent(typeof(VehicleDamage))]
public class VehicleHealth : MonoBehaviour
	{
	public float maxDamage = 1.0f;			// Mesh damage level that wrecks the vehicle

	VehicleController m_vehicle;
	VehicleDamage m_damage;
	VehicleInput m_playerInput;
	bool m_wrecked = false;

	public float health => Mathf.Clamp01(1.0f - m_damage.meshDamage / maxDamage);
	public bool wrecked => m_wrecked;


	void OnEnable ()
		{
		m_vehicle = GetComponent<VehicleController>();
		m_damage = GetComponent<VehicleDamage>();
		m_playerInput = GetComponent<VehicleInput>();
		}


	void Update ()
		{
		if (!m_wrecked && health <= 0.0f)
			{
			// Wrecked: take the control from the player and keep the vehicle braked

			m_wrecked = true;
			if (m_playerInput != null) m_playerInput.enabled = false;

			m_vehicle.throttleInput = 0.0f;
			m_vehicle.brakeInput = 1.0f;
			}
		else
		if (m_wrecked && health > 0.0f)
			{
			// Repaired: give the control back

			m_wrecked = false;
			if (m_playerInput != null) m_playerInput.enabled = true;
			}
		}
	}
```

- `health` goes from 1, intact, to 0, wrecked. Show it in your UI.
- `meshDamage` grows only when **Meshes** of `VehicleDamage` has meshes. For a vehicle without them, use `nodeDamage`.
- Tune **Max Damage** by play-testing: raise it until the vehicle survives the hits you want.
- With `VehicleInput` disabled, its Repair action is disabled too. Your game repairs the wrecked vehicle with `Repair()` or `RepairImmediate()`, for example when it [respawns](reset-pause.md#respawn).
- A health system based on the impacts instead subtracts from the health in an `onImpact` handler, in proportion to `localImpactVelocity.magnitude` above a threshold.

## See also

- [Damage and repair](../guides/effects/damage.md)
- [Reset, respawn and pause](reset-pause.md)
