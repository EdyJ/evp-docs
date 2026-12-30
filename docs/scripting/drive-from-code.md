# Drive a vehicle from code

Make a script the driver of a vehicle: an AI, a cutscene, a replay, a network client or your own input. The script writes the four inputs of [`VehicleController`](../components/vehicle-controller.md#vehicle-controls).

## Write the inputs

1. Disable or remove `VehicleInput` on the vehicle. It writes the four inputs on every physics step, overwriting any other script. Disabling it sets the inputs to zero once.
2. Write `steerInput`, `throttleInput`, `brakeInput` and `handbrakeInput` from `Update` or `FixedUpdate`, within the ranges of [Vehicle Controls](../components/vehicle-controller.md#vehicle-controls). The controller reads them on its next physics step.
3. Reverse with a negative `throttleInput`. The brake pedal that drives in reverse is a feature of `VehicleInput`: your script picks the direction itself.
4. Hold the vehicle still with `throttleInput` 0 and `brakeInput` 1.

With a [VehicleManager](../components/vehicle-manager.md), keep the vehicles your script drives out of its **Vehicles**: selecting a vehicle enables its `VehicleInput`, or points the common `VehicleInput` at it.

## Example: hold a speed

This script takes over from the player while it's enabled, and gives the control back when it's disabled. It holds **Target Speed** with a fixed steering.

```cs title="ScriptedDriver.cs"
using UnityEngine;
using EVP;

[RequireComponent(typeof(VehicleController))]
public class ScriptedDriver : MonoBehaviour
	{
	public float targetSpeed = 15.0f;		// m/s
	[Range(-1,1)]
	public float steer = 0.0f;

	VehicleController m_vehicle;
	VehicleInput m_playerInput;


	void OnEnable ()
		{
		m_vehicle = GetComponent<VehicleController>();

		// Take over from the player

		m_playerInput = GetComponent<VehicleInput>();
		if (m_playerInput != null) m_playerInput.enabled = false;
		}


	void OnDisable ()
		{
		if (m_playerInput != null) m_playerInput.enabled = true;
		}


	void FixedUpdate ()
		{
		float speedError = targetSpeed - m_vehicle.speed;

		m_vehicle.steerInput = steer;
		m_vehicle.throttleInput = Mathf.Clamp01(speedError * 0.5f);
		m_vehicle.brakeInput = Mathf.Clamp01(-speedError * 0.5f);
		m_vehicle.handbrakeInput = 0.0f;
		}
	}
```

Add it to a vehicle and enter Play mode: the vehicle accelerates to 15 m/s (54 km/h) and holds that speed. The keyboard no longer moves it.

## VehicleRandomInput as a template

[VehicleRandomInput](../components/vehicle-random-input.md) is a script driver included in the package: it writes random steering, throttle and brake, moving the steering and throttle toward each new value at a set rate. Its source is a starting point for drivers that write the inputs gradually.

## See also

- [AI drivers and path following](recipes/ai-drivers.md)
- [Touch controls](../guides/input/touch-controls.md)
- [Player input options](../guides/input/player-input.md)
