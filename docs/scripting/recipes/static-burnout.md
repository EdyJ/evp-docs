# Static burnout

Spin the rear wheels with the vehicle held in place by the front brakes, pressing throttle and brake together at a standstill.

`VehicleController` combines throttle and brake into a single input on each wheel, so with throttle and brake together the drive wheels neither drive nor brake, and the other wheels brake. A script changes the inputs during the burnout:

- The front wheels become the handbrake wheels, and the rear wheels stop being handbrake wheels.
- The brake input goes to the handbrake input: it holds the front wheels only.
- The throttle input stays: the rear drive wheels spin.
- Traction Control is turned off, so the rear wheels can spin.

When either pedal is released, the wheels and Traction Control get their settings back.

## The script

```cs title="StaticBurnout.cs"
using UnityEngine;
using EVP;

// Runs after VehicleInput (-500), which writes the inputs, and before VehicleController (0)

[DefaultExecutionOrder(-200)]
[RequireComponent(typeof(VehicleController))]
public class StaticBurnout : MonoBehaviour
	{
	public float maxStartSpeed = 1.0f;		// m/s. A burnout starts only below this speed

	VehicleController m_vehicle;
	bool[] m_handbrakeWheels = new bool[0];
	bool m_tractionControl = false;
	bool m_burnout = false;

	public bool burnout => m_burnout;


	void OnEnable ()
		{
		m_vehicle = GetComponent<VehicleController>();
		}


	void OnDisable ()
		{
		if (m_burnout) EndBurnout();
		}


	void FixedUpdate ()
		{
		// Throttle and brake together: start at a standstill, keep while both are pressed

		bool pedals = m_vehicle.throttleInput > 0.0f && m_vehicle.brakeInput > 0.0f;

		if (!m_burnout && pedals && m_vehicle.absoluteSpeed < maxStartSpeed)
			StartBurnout();
		else
		if (m_burnout && !pedals)
			EndBurnout();

		// The brake goes to the handbrake, which holds the front wheels only

		if (m_burnout)
			{
			m_vehicle.handbrakeInput = Mathf.Max(m_vehicle.handbrakeInput, m_vehicle.brakeInput);
			m_vehicle.brakeInput = 0.0f;
			}
		}


	void StartBurnout ()
		{
		WheelData[] wheelData = m_vehicle.wheelData;
		m_handbrakeWheels = new bool[wheelData.Length];

		for (int i = 0; i < wheelData.Length; i++)
			{
			m_handbrakeWheels[i] = wheelData[i].wheel.handbrake;
			wheelData[i].wheel.handbrake = wheelData[i].positionRatio > 0.5f;
			}

		m_tractionControl = m_vehicle.tractionControl;
		m_vehicle.tractionControl = false;
		m_burnout = true;
		}


	void EndBurnout ()
		{
		WheelData[] wheelData = m_vehicle.wheelData;

		for (int i = 0; i < wheelData.Length && i < m_handbrakeWheels.Length; i++)
			wheelData[i].wheel.handbrake = m_handbrakeWheels[i];

		m_vehicle.tractionControl = m_tractionControl;
		m_burnout = false;
		}
	}
```

The script changes the inputs that [VehicleInput](../../components/vehicle-input.md) writes, so it runs between both: see [Execution order](../index.md#execution-order).

## Use it

1. Add `StaticBurnout` to a rear-drive vehicle with `VehicleInput`, such as the `Sport Coupe` prefab.
2. At a standstill, press throttle and brake together. The rear wheels spin while the front wheels stay locked.
3. Release the brake to launch the vehicle, or the throttle to stop the burnout.

Notes:

- Pressing the brake alone first, with **Auto Reverse** on, selects reverse once the vehicle is stopped: the throttle pedal then brakes, and there is no burnout. See [Auto Reverse](../../components/vehicle-input.md#auto-reverse).
- The vehicle creeps forward slowly during the burnout, about 0.5 m/s with the `Sport Coupe`: the locked front wheels don't fully hold the force of the spinning rear wheels.
- The front wheels hold the vehicle with the force of **Max Brake Force** and **Brake Balance**. A vehicle with weak front brakes moves forward faster.

## See also

- [Brakes and driving aids](../../guides/handling/brakes-aids.md)
- [Drive a vehicle from code](../drive-from-code.md)
