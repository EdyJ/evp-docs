# Differential presets

Switch a vehicle among an open, a limited-slip and a locked differential at runtime. EVP doesn't simulate a differential: a script imitates one by swapping a set of motor and handling parameters of `VehicleController`.

| Parameter | Open | Locked |
|---|---|---|
| **Max Drive Force** (`maxDriveForce`) | Lower | Higher |
| **Max Drive Slip** (`maxDriveSlip`) | Higher | Lower |
| **Drive Force To Max Slip** (`driveForceToMaxSlip`) | Lower | Higher |
| **Handling Bias** (`handlingBias`) | Higher: more oversteer | Lower: more understeer |

The limited-slip preset sits between both. The parameters are described in [Motor](../../components/vehicle-controller.md#motor) and [Vehicle Balance](../../components/vehicle-controller.md#vehicle-balance).

## The script

```cs title="DifferentialPresets.cs"
using UnityEngine;
using EVP;

[RequireComponent(typeof(VehicleController))]
public class DifferentialPresets : MonoBehaviour
	{
	[System.Serializable]
	public class Preset
		{
		public float maxDriveForce;			// N
		public float maxDriveSlip;			// m/s
		public float driveForceToMaxSlip;	// N
		[Range(0,1)]
		public float handlingBias;
		}

	public enum Differential { Open, LimitedSlip, Locked };
	public Differential differential = Differential.LimitedSlip;

	public Preset open = new Preset() { maxDriveForce = 7000.0f, maxDriveSlip = 12.0f, driveForceToMaxSlip = 600.0f, handlingBias = 0.55f };
	public Preset limitedSlip = new Preset() { maxDriveForce = 8000.0f, maxDriveSlip = 9.0f, driveForceToMaxSlip = 1000.0f, handlingBias = 0.5f };
	public Preset locked = new Preset() { maxDriveForce = 9000.0f, maxDriveSlip = 6.0f, driveForceToMaxSlip = 1500.0f, handlingBias = 0.45f };

	VehicleController m_vehicle;
	Differential m_applied;


	void OnEnable ()
		{
		m_vehicle = GetComponent<VehicleController>();
		Apply();
		}


	void Update ()
		{
		if (differential != m_applied) Apply();
		}


	void Apply ()
		{
		Preset preset = limitedSlip;
		if (differential == Differential.Open) preset = open;
		else if (differential == Differential.Locked) preset = locked;

		m_vehicle.maxDriveForce = preset.maxDriveForce;
		m_vehicle.maxDriveSlip = preset.maxDriveSlip;
		m_vehicle.driveForceToMaxSlip = preset.driveForceToMaxSlip;
		m_vehicle.handlingBias = preset.handlingBias;

		m_applied = differential;
		}
	}
```

The limited-slip preset holds the values of the `Sport Coupe` prefab. For another vehicle, copy its values into **Limited Slip**, and derive the other two presets from them.

## Use it

1. Add `DifferentialPresets` to the vehicle and adjust the presets.
2. Set `differential` from your game, a menu or a key. The preset applies in the next `Update` of `DifferentialPresets`.

`DifferentialPresets` writes the four parameters only when the preset changes. Together with [Simulate a manual gearbox](manual-gearbox.md), which writes **Max Drive Force** on every frame, the force of the gear applies.

## See also

- [Grip and balance](../../guides/handling/grip-balance.md)
- [Drift](../../guides/handling/drift.md)
