# Simulate a manual gearbox

Add gears the player shifts up and down, with an rpm for a tachometer. EVP doesn't simulate an engine or a gearbox: the drive force of `VehicleController` decreases with speed up to **Max Speed Forward**. A script imitates gears by swapping that top speed and the drive force for each gear:

```mermaid
graph LR
  Shift[Shift Up / Shift Down] --> Gear[Gear]
  Gear --> Limits["maxSpeedForward<br/>maxDriveForce"]
  Limits --> Controller[VehicleController]
  Speed[speed] --> Rpm["rpm = speed / gear top speed"]
  Gear --> Rpm
```

- Low gears: low top speed, high drive force. High gears: the opposite.
- The drive force of each gear falls to zero at its top speed, like an engine at its rev limit. See [Motor](../../components/vehicle-controller.md#motor).
- The rpm is estimated from the speed: idle at rest, max rpm at the top speed of the gear.

## The script

```cs title="ManualGearbox.cs"
using UnityEngine;
using UnityEngine.InputSystem;
using EVP;

[RequireComponent(typeof(VehicleController))]
public class ManualGearbox : MonoBehaviour
	{
	[System.Serializable]
	public class Gear
		{
		public float maxSpeed;			// m/s. Top speed in this gear
		public float maxDriveForce;		// N. Drive force per drive wheel at zero speed
		}

	public Gear[] gears = new Gear[]
		{
		new Gear() { maxSpeed = 14.0f, maxDriveForce = 8000.0f },
		new Gear() { maxSpeed = 24.0f, maxDriveForce = 6000.0f },
		new Gear() { maxSpeed = 36.0f, maxDriveForce = 4500.0f },
		new Gear() { maxSpeed = 50.0f, maxDriveForce = 3500.0f },
		new Gear() { maxSpeed = 65.0f, maxDriveForce = 2800.0f },
		new Gear() { maxSpeed = 80.0f, maxDriveForce = 2300.0f },
		};

	public float idleRpm = 800.0f;
	public float maxRpm = 7000.0f;

	[Header("Input Actions")]
	public InputActionReference shiftUpAction;
	public InputActionReference shiftDownAction;

	VehicleController m_vehicle;
	VehicleAudio m_audio;
	int m_gear = 0;
	float m_rpm = 0.0f;

	public int gear => m_gear + 1;
	public float rpm => m_rpm;


	void OnEnable ()
		{
		m_vehicle = GetComponent<VehicleController>();
		m_audio = GetComponent<VehicleAudio>();

		if (shiftUpAction != null) shiftUpAction.action.Enable();
		if (shiftDownAction != null) shiftDownAction.action.Enable();
		}


	void Update ()
		{
		if (gears.Length == 0) return;

		// Shift up or down

		if (shiftUpAction != null && shiftUpAction.action.WasPressedThisFrame())
			m_gear++;

		if (shiftDownAction != null && shiftDownAction.action.WasPressedThisFrame())
			m_gear--;

		m_gear = Mathf.Clamp(m_gear, 0, gears.Length - 1);

		// The gear sets the top speed and the drive force of the vehicle

		Gear current = gears[m_gear];
		m_vehicle.maxSpeedForward = current.maxSpeed;
		m_vehicle.maxDriveForce = current.maxDriveForce;

		// Estimate the rpm: the top speed of the gear is the max rpm

		m_rpm = Mathf.Lerp(idleRpm, maxRpm, m_vehicle.speed / current.maxSpeed);
		m_vehicle.debugText = $"Gear {gear}  {m_rpm,5:0} rpm";

		// The engine sound follows the gear: VehicleAudio simulates a single gear,
		// reaching its Max Rpm at the top speed of this gear

		if (m_audio != null && m_vehicle.wheelData.Length > 0)
			{
			float wheelRpm = current.maxSpeed / m_vehicle.wheelData[0].collider.radius * VehicleController.WToRpm;

			m_audio.engine.gears = 1;
			m_audio.engine.wheelsToEngineRatio = (m_audio.engine.maxRpm - m_audio.engine.idleRpm) / wheelRpm;
			}
		}
	}
```

The gear values suit the `Sport Coupe` prefab. For another vehicle, start from its **Max Speed Forward** and **Max Drive Force** for the top gear and the first gear.

## Set it up

1. Add `ManualGearbox` to the vehicle.
2. Assign two button actions of your actions asset to **Shift Up Action** and **Shift Down Action**.
3. Fill **Gears** from first to top gear.
4. For the tachometer, read `gear` and `rpm` from your UI. The script also shows them in [VehicleTelemetry](../../components/vehicle-telemetry.md) through [`debugText`](../../components/vehicle-controller.md#debugtext).

The engine sound of [VehicleAudio](../../components/vehicle-audio.md) has its own simulated gears, which would shift at other speeds. The script sets its **Gears** to 1 and changes its **Wheels To Engine Ratio** with each gear, so the sound drops on each upshift.

## Behavior

- Shifting down above the top speed of the lower gear brakes the vehicle while the throttle is pressed: the drive wheels oppose the motion, as above **Max Speed Forward**.
- Reverse uses **Max Speed Reverse** and the drive force of the current gear.
- There is no clutch, neutral or stall.

## See also

- [Speed and acceleration](../../guides/handling/speed-acceleration.md)
- [Vehicle audio](../../guides/effects/audio.md)
- [Read the vehicle state](../read-state.md#gear-and-rpm)
