# Networked multiplayer

Synchronize EVP vehicles over the network with the networking system of your choice. EVP includes no networking code. A vehicle is a standard `Rigidbody` driven by four inputs, so the usual approach of networked physics objects applies.

## Owner and replicas

One instance owns each vehicle and simulates it. It sends the vehicle's inputs and state to the other instances, which show replicas:

```mermaid
graph LR
  Owner["Owner<br/>VehicleInput → VehicleController"] -- "inputs<br/>position, rotation, velocities" --> Network((Network))
  Network --> Replica1["Replica<br/>applies the state"]
  Network --> Replica2["Replica<br/>applies the state"]
```

- **Owner**: the player's machine, or the server in a server-authoritative game. It runs `VehicleInput`, or receives the player's inputs and writes them to the controller.
- **Sent state**: the `Rigidbody` position, rotation, linear and angular velocity, and the four inputs.
- **Replicas**: disable `VehicleInput` on them. Apply the received state to the `Rigidbody`, interpolating or extrapolating between updates as your networking system provides, and write the received inputs to the controller.

Keep `VehicleController` and the add-ons enabled on the replicas: the visual wheels, audio, tire marks and brake lights then follow the replica's motion and inputs, with nothing more to synchronize.

## Client-side prediction and rollback

Exact client-side prediction with rollback (replicate and reconcile) isn't possible with EVP. Rollback restores a past state and simulates it again with the corrected inputs. EVP builds on `WheelCollider`, and the internal state of a `WheelCollider` can't be read or restored. Two instances with the same `Rigidbody` state and the same inputs diverge.

Synchronize the state as above, with the owner's state as the reference.

## See also

- [Drive a vehicle from code](../drive-from-code.md)
- [Read the vehicle state](../read-state.md)
