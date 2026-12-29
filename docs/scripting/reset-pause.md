# Reset, respawn and pause

Put a flipped vehicle back on its wheels, move it to a spawn point, stop the player's control, or freeze it without stopping the game.

## Reset

[`ResetVehicle()`](../components/vehicle-controller.md#resetvehicle) puts a flipped vehicle back on its wheels:

```cs
vehicle.ResetVehicle();
```

- It doesn't work while [RigidbodyPause](../components/rigidbody-pause.md) freezes the vehicle.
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
- **[`paused`](../components/vehicle-controller.md#paused)** and [`SingleStep()`](../components/vehicle-controller.md#singlestep), for tools such as replays. The vehicle doesn't freeze: the `Rigidbody` keeps running under physics.

Components of yours that advance over time check `paused`, and skip their update while it's `true`.

## See also

- [Impacts, damage and vehicle health](impacts-damage.md)
- [RigidbodyPause](../components/rigidbody-pause.md)
