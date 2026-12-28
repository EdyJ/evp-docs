# AI drivers and path following

Drive vehicles along a path with a script. EVP has no built-in AI: no waypoint follower, traffic or racing line. An AI driver is a script that writes the four inputs of the vehicle, as in [Drive a vehicle from code](../drive-from-code.md):

```mermaid
graph LR
  Target[Next target point] --> Error["Heading error<br/>and speed error"]
  Error --> Inputs["steerInput<br/>throttleInput, brakeInput"]
  Inputs --> Vehicle[VehicleController]
  Vehicle -- "position, speed" --> Error
```

On each physics step, the script compares where the vehicle goes with where it should go, and corrects the inputs.

## Follow waypoints

This script drives through **Waypoints** in a loop. It steers toward the next waypoint, and slows down while the waypoint is off the heading.

```cs title="WaypointDriver.cs"
using UnityEngine;
using EVP;

[RequireComponent(typeof(VehicleController))]
public class WaypointDriver : MonoBehaviour
	{
	public Transform[] waypoints = new Transform[0];
	public float cruiseSpeed = 15.0f;		// m/s
	public float cornerSpeed = 7.0f;		// m/s. Speed with the waypoint 45° or more off the heading
	public float reachDistance = 6.0f;		// m

	VehicleController m_vehicle;
	int m_waypoint = 0;


	void OnEnable ()
		{
		m_vehicle = GetComponent<VehicleController>();
		}


	void FixedUpdate ()
		{
		if (waypoints.Length == 0) return;

		// Head for the next waypoint once this one is reached

		Vector3 localTarget = transform.InverseTransformPoint(waypoints[m_waypoint].position);

		if (localTarget.magnitude < reachDistance)
			{
			m_waypoint = (m_waypoint + 1) % waypoints.Length;
			localTarget = transform.InverseTransformPoint(waypoints[m_waypoint].position);
			}

		// Steer toward the waypoint

		float headingError = Mathf.Atan2(localTarget.x, localTarget.z) * Mathf.Rad2Deg;
		m_vehicle.steerInput = Mathf.Clamp(headingError / m_vehicle.maxSteerAngle, -1.0f, 1.0f);

		// Slow down while turning, and hold the target speed

		float targetSpeed = Mathf.Lerp(cruiseSpeed, cornerSpeed, Mathf.Abs(headingError) / 45.0f);
		float speedError = targetSpeed - m_vehicle.speed;

		m_vehicle.throttleInput = Mathf.Clamp01(speedError * 0.5f);
		m_vehicle.brakeInput = Mathf.Clamp01(-speedError * 0.5f);
		m_vehicle.handbrakeInput = 0.0f;
		}
	}
```

1. Place empty GameObjects along the path, in driving order, as the waypoints.
2. Disable or remove `VehicleInput` on the vehicle.
3. Add `WaypointDriver` and assign the waypoints to **Waypoints**.
4. Enter Play mode: the vehicle drives the loop.

Keep the waypoints farther apart than **Reach Distance**, and the turns between consecutive waypoints gentle: the script corrects the heading toward each waypoint, and overshoots sharp corners. Split a sharp corner into several waypoints.

## Beyond waypoints

- **Smoother paths**: steer toward a point that moves along a spline ahead of the vehicle, instead of toward the waypoints themselves.
- **Pathfinding**: Unity's NavMesh plans paths for characters, which can turn on the spot. A vehicle needs paths it can drive, with a minimum turning radius: look into Dubins paths, or follow a NavMesh path loosely with lookahead points.
- **Heading only**: [FollowHeading](../../components/follow-heading.md) steers the vehicle toward a compass heading, on top of the steering another component writes.
- **Random driving**: [VehicleRandomInput](../../components/vehicle-random-input.md) drives at random, for unattended vehicles. It avoids nothing.

## See also

- [Drive a vehicle from code](../drive-from-code.md)
- [Several vehicles](../../get-started/multiple-vehicles.md)
