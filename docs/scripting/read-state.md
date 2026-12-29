# Read the vehicle state

Read speed, wheel contact, slip and surfaces from `VehicleController`, for speedometers, game logic and AI decisions. The values are updated on every physics step. Read them from `Update` for UI, or from `FixedUpdate` for logic.

## Speed and motion

- [`speed`](../components/vehicle-controller.md#speed) for a speedometer. Multiply by 3.6 for km/h, by 2.237 for mph.
- [`absoluteSpeed`](../components/vehicle-controller.md#absolutespeed) for the speed while sliding.
- [`speedAngle`](../components/vehicle-controller.md#speedangle) to detect a slide.
- [`steerAngle`](../components/vehicle-controller.md#steerangle) for a steering wheel or a steering indicator.
- [`cachedRigidbody`](../components/vehicle-controller.md#cachedrigidbody) for the position, the rotation and the velocities in world space.

`speed` and `absoluteSpeed` are relative to the ground the vehicle rests on. The velocity of the `Rigidbody` is not: see [Moving platforms](gravity-platforms.md#moving-platforms).

## Wheels

[`wheelData`](../components/vehicle-controller.md#wheeldata) holds the state of each wheel, in the order of **Wheels**. It's empty until the controller is enabled. The [`WheelData`](../components/vehicle-controller.md#wheeldata-type) members a script uses most:

- [`grounded`](../components/vehicle-controller.md#wheeldata-grounded) and [`suspensionCompression`](../components/vehicle-controller.md#wheeldata-suspensioncompression): contact and suspension.
- [`tireSlip`](../components/vehicle-controller.md#wheeldata-tireslip) and [`combinedTireSlip`](../components/vehicle-controller.md#wheeldata-combinedtireslip): wheel spin, lock and sliding.
- [`downforce`](../components/vehicle-controller.md#wheeldata-downforce) and [`tireForce`](../components/vehicle-controller.md#wheeldata-tireforce): load and grip in use.
- [`angularVelocity`](../components/vehicle-controller.md#wheeldata-angularvelocity): spin rate. Multiply by [`WToRpm`](../components/vehicle-controller.md#wtorpm) for rpm.

## Ground material per wheel

[`groundMaterial`](../components/vehicle-controller.md#wheeldata-groundmaterial) gives the surface under each wheel, from the [GroundMaterialManager](../components/ground-material-manager.md). Its fields are those of the [`GroundMaterial`](../components/ground-material-manager.md#groundmaterial) class: `physicMaterial`, `grip`, `drag`, `surfaceType` and the effects.

It keeps its last value while the wheel is in the air: check [`grounded`](../components/vehicle-controller.md#wheeldata-grounded) first.

## Example: airborne, sliding and off-road

This script reads the state of the vehicle assigned to **Vehicle**, from any GameObject.

```cs title="VehicleStateReader.cs"
using UnityEngine;
using EVP;

public class VehicleStateReader : MonoBehaviour
	{
	public VehicleController vehicle;

	float m_speedKmh = 0.0f;
	bool m_sliding = false;
	bool m_airborne = false;
	bool m_offroad = false;

	public float speedKmh => m_speedKmh;
	public bool sliding => m_sliding;
	public bool airborne => m_airborne;
	public bool offroad => m_offroad;


	void Update ()
		{
		if (vehicle == null) return;

		m_speedKmh = vehicle.speed * 3.6f;
		m_sliding = vehicle.absoluteSpeed > 5.0f && Mathf.Abs(vehicle.speedAngle) > 15.0f;

		// Count the wheels on the ground, and those on soft surfaces

		int grounded = 0;
		int soft = 0;

		foreach (WheelData wd in vehicle.wheelData)
			{
			if (!wd.grounded) continue;

			grounded++;
			if (wd.groundMaterial != null && wd.groundMaterial.surfaceType == GroundMaterial.SurfaceType.Soft)
				soft++;
			}

		m_airborne = vehicle.wheelData.Length > 0 && grounded == 0;
		m_offroad = grounded > 0 && soft == grounded;
		}
	}
```

- `sliding` is true above 5 m/s with more than 15° between the heading and the velocity.
- `airborne` is true while no wheel touches the ground.
- `offroad` is true while all the wheels on the ground are on surfaces of type Soft.

## Gear and rpm

EVP doesn't simulate an engine or a gearbox. [VehicleAudio](../components/vehicle-audio.md) simulates a gear and an rpm for the engine sound, and a tachometer can show them:

```cs
VehicleAudio vehicleAudio = vehicle.GetComponent<VehicleAudio>();
int gear = vehicleAudio.simulatedGear;
float rpm = vehicleAudio.simulatedEngineRpm;
```

See [`simulatedGear`](../components/vehicle-audio.md#simulatedgear) and [`simulatedEngineRpm`](../components/vehicle-audio.md#simulatedenginerpm). For gears that change the vehicle's behavior, see [Simulate a manual gearbox](recipes/manual-gearbox.md).

## On-screen values

[VehicleTelemetry](../components/vehicle-telemetry.md) shows the wheel data on screen while you develop. A script can add its own line through [`debugText`](../components/vehicle-controller.md#debugtext):

```cs
vehicle.debugText = $"Speed {vehicle.speed * 3.6f:0} km/h";
```
