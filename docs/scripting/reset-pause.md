# Reset, respawn and pause

Put a flipped vehicle back on its wheels, move it to a spawn point, stop the player's control, or freeze it without stopping the game.

## Reset

[`ResetVehicle()`](../components/vehicle-controller.md#resetvehicle) puts the vehicle upright with its current heading, lifted 1.6 m, at rest:

```cs
vehicle.ResetVehicle();
```

- It does nothing while the `VehicleController` is disabled, such as while [RigidbodyPause](../components/rigidbody-pause.md) freezes the vehicle.
- The Reset action of `VehicleInput` calls it (<kbd>Enter</kbd>, gamepad Start).

## Respawn

Move the `Rigidbody` to the spawn point and stop it. This script respawns the vehicle at **Spawn Point** when it falls below **Min Height**, or when your game calls `Respawn()`. It also repairs the damage.

```cs title="VehicleRespawn.cs"
using UnityEngine;
using EVP;

[RequireComponent(typeof(Rigidbody))]
public class VehicleRespawn : MonoBehaviour
	{
	public Transform spawnPoint;
	public float minHeight = -10.0f;		// m. Respawns when the vehicle falls below this height

	Rigidbody m_rigidbody;


	void OnEnable ()
		{
		m_rigidbody = GetComponent<Rigidbody>();
		}


	void FixedUpdate ()
		{
		if (m_rigidbody.position.y < minHeight) Respawn();
		}


	public void Respawn ()
		{
		if (spawnPoint == null) return;

		m_rigidbody.position = spawnPoint.position;
		m_rigidbody.rotation = spawnPoint.rotation;
		m_rigidbody.linearVelocity = Vector3.zero;
		m_rigidbody.angularVelocity = Vector3.zero;

		VehicleDamage damage = GetComponent<VehicleDamage>();
		if (damage != null) damage.RepairImmediate();
		}
	}
```

## Stop the player's control

For a countdown or a cutscene, keep the vehicle in the simulation but out of the player's hands:

1. Disable `VehicleInput`.
2. Set `throttleInput` to 0 and `brakeInput` to 1.

Enable `VehicleInput` again to give the control back. See [Drive a vehicle from code](drive-from-code.md#write-the-inputs).

## Pause

Two ways to pause a vehicle without setting `Time.timeScale` to 0:

- **[RigidbodyPause](../components/rigidbody-pause.md)** freezes the vehicle in place while its `pause` field is `true`, and restores its velocity when it's set back to `false`. Use it for gameplay. The shipped vehicles have it, toggled by the Pause action (<kbd>P</kbd>).
- **[`paused`](../components/vehicle-controller.md#paused)** stops only the updates of `VehicleController`, keeping its internal state, while the `Rigidbody` and the `WheelCollider`s keep running under physics. [`SingleStep()`](../components/vehicle-controller.md#singlestep) advances the controller one step while paused. They are meant for tools such as replays.

Components of yours that advance over time check `paused`, and skip their update while it's `true`.

## See also

- [Impacts, damage and vehicle health](impacts-damage.md)
- [RigidbodyPause](../components/rigidbody-pause.md)
