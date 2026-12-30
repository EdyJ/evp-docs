# Troubleshooting

## Setup

### The vehicle ignores the keyboard or gamepad

**Symptom:** everything compiles and the vehicle drives from scripts, but not with the keyboard or the gamepad. No error is logged.

**Cause:** one of these:

- The action fields of `VehicleInput` are empty. This happens to EVP components in your own prefabs and scenes that are neither instances nor variants of the package prefabs.
- Active Input Handling doesn't include the Input System.

**Fix:**

- Press **Assign default actions** in the Inspector of the component: it fills only the empty fields. See [Empty action fields](../guides/input/player-input.md#empty-action-fields).
- Check the **Project Settings** section of the EVP readme, and press **Fix** on the Active Input Handling issue.

See also [Upgrading from EVP 5](index.md#upgrading-from-evp-5).

### EVP materials render pink

**Symptom:** the vehicles and the city render pink in the Built-In render pipeline.

**Cause:** the EVP materials use Shader Graphs, and the Shader Graph package isn't installed.

**Fix:** press **Fix** on the Shader Graph issue in the **Project Settings** section of the EVP readme.

### Vehicles jitter or behave erratically

**Symptom:** vehicles jitter, shake or react strangely on the ground.

**Cause:** the physics or time settings differ from the ones EVP recommends.

**Fix:** press **Fix** on each issue in the **Project Settings** section of the EVP readme.

### The demo scenes look washed out or too dark

**Symptom:** the colors and the lighting of the demo scenes look faded, or much darker than expected.

**Cause:** the color space differs from the one the demo scenes are authored in.

**Fix:** press **Fix** on the Color Space issue in the **Project Settings** section of the EVP readme.

## Rendering

### Built-In render pipeline: tire marks have no shadows, smoke and dust cast square shadows

**Symptom:** in the Built-In render pipeline, tire marks don't receive shadows and stand out in shadowed areas. Smoke and dust particles cast solid square shadows.

**Cause:** a known limitation of the EVP 6 Shader Graphs in the Built-In render pipeline.

**Fix:** use the EVP 5 shaders, which support both. The 6.0 [Breaking changes](../about/changelog.md#breaking-changes) of the changelog describe the workaround.

## Vehicles

### Wheels spin sideways or face the wrong way

**Symptom:** at Play, the visual wheels turn sideways or rotate around the wrong axis.

**Cause:** the local axes of the **Wheel Transform** aren't aligned with the vehicle.

**Fix:** create an empty GameObject at each wheel center, aligned with the vehicle, make the wheel mesh its child, and assign the empty as **Wheel Transform**.

→ [Wheel visuals](../guides/vehicles/create-vehicle.md#wheel-visuals)

### The car behaves erratically after impacts

**Symptom:** the car drives normally until an impact, then pulls to a side or handles differently.

**Cause:** the `WheelCollider` transforms are in **Nodes** of `VehicleDamage`, and the impact moved and rotated them. The handling changes with the wheel positions and angles.

**Fix:** repair the vehicle (<kbd>R</kbd>) to restore the wheels. For less rotation per impact, lower **Node Damage Radius** and **Node Rotation Rate**. For less offset, lower **Max Displacement**, which also limits the body dents. For damage with no effect on the handling, remove the `WheelCollider` transforms from **Nodes**.

→ [Amount of damage](../guides/effects/damage.md#amount-of-damage)

### Impacts don't deform the vehicle

**Symptom:** the vehicle has `VehicleDamage`, but impacts don't dent the body or its colliders, and each impact logs errors in the Console.

**Cause:** the models in **Meshes** or **Colliders** of `VehicleDamage` don't have **Read/Write** enabled.

**Fix:** enable **Read/Write** in the import settings of those models.

→ [Read/Write](../guides/effects/damage.md#readwrite)

### Impacts cause a noticeable lag

**Symptom:** the game stalls for a moment on each impact of a vehicle with `VehicleDamage`.

**Cause:** deforming the colliders is expensive: the mesh colliders are recomputed on each impact.

**Fix:** remove the colliders from **Colliders** in `VehicleDamage`.

→ [Impacts cause lag](../guides/effects/damage.md#impacts-cause-lag)

### Scaled vehicles don't work

**Symptom:** a vehicle scaled in the scene or the prefab behaves unpredictably, while the same vehicle at scale 1 drives well.

**Cause:** scales other than 1 on the Rigidbody, the WheelColliders or their parent GameObjects aren't supported.

**Fix:** scale only the mesh GameObjects, so the Rigidbody and the WheelColliders keep a final scale of 1. Then adjust the WheelColliders to the new wheel positions and sizes.

→ [Scaled vehicles](../guides/vehicles/create-vehicle.md#scaled-vehicles)

### The handbrake doesn't lock the wheels

**Symptom:** with the handbrake applied, the wheels keep turning and the vehicle barely slows down.

**Cause:** **Handbrake Mode** is Slip, so the wheels keep turning at speed. A high **Brake Balance** also leaves little force at the rear, and only the wheels marked **Handbrake** in **Wheels** brake with the handbrake.

**Fix:** set **Handbrake Mode** to Ratio and **Max Handbrake Ratio** to 1. Lower **Brake Balance**, and check the **Handbrake** flags in **Wheels**.

### The car is hard to turn at high speed

**Symptom:** at high speed the car runs wide in corners, and more steering doesn't tighten the turn.

**Cause:** understeer at speed: the front wheels lose grip before the rear ones.

**Fix:** in `VehicleController`, move the **Aerodynamics** balance toward the front, with **Aerodynamic Downforce** above 0. Lower the **Steering Limit** ratio: it reduces the steering angle with speed.

→ [Symptoms and fixes](../guides/handling/grip-balance.md#symptoms-and-fixes)

## Effects

### Tire marks don't show, or hide under road meshes

**Symptom:** the wheels skid but leave no tire marks, or the marks show only in places.

**Cause:** one of these:

- The vehicle has no `VehicleTireEffects`, or the scene has no `GroundMaterialManager`.
- The `PhysicsMaterial` of the ground collider has no entry in the `GroundMaterialManager`, or its entry has no **Marks Renderer**.
- The ground has a Rigidbody. Tire marks are drawn on static surfaces only.
- A visible road mesh sits above the collider the wheels touch.

**Fix:** map the ground material in the `GroundMaterialManager` with a `TireMarksRenderer`. For marks hidden under a road mesh, raise **Ground Offset** of the `TireMarksRenderer`.

→ [Marks under road meshes](../guides/effects/tire-marks-smoke.md#marks-under-road-meshes)
