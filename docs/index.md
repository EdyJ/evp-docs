# Edy's Vehicle Physics

Documentation for Edy's Vehicle Physics (EVP), an easy to use vehicle physics package for Unity.

!!! note "Work in progress"

    The documentation for EVP 6 is being written. This page is a placeholder.

```mermaid
graph LR
  Input[Vehicle input] --> Controller[Vehicle Controller]
  Controller --> Wheels[Wheel Colliders]
  Wheels --> Rigidbody
```

```cs
using UnityEngine;
using EVP;

public class Example : MonoBehaviour
{
    public VehicleController vehicle;

    void Update ()
    {
        Debug.Log(vehicle.speed);
    }
}
```
