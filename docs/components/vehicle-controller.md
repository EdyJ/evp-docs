# VehicleController

Simulates the vehicle: tire forces, steering, motor, brakes, driving aids and aerodynamics, on top of the suspension of Unity's `WheelCollider`. It's the only component a vehicle requires; the other [vehicle components](index.md#vehicle) are optional add-ons.

- Goes on the vehicle root, together with a `Rigidbody` (added automatically) and the body colliders.
- Each wheel is a `WheelCollider` in a child GameObject, referenced from **Wheels**.
- When enabled, it sets the `maxAngularVelocity` (14 rad/s) and `maxDepenetrationVelocity` (8 m/s) of the `Rigidbody`. It also sets the center of mass, and overrides some `WheelCollider` settings: see [WheelCollider settings](#wheelcollider-settings).
- Disables itself with a Console message when **Wheels** is empty or an element has no **Wheel Collider**.

!!! example "Image: VehicleController Inspector"

    The full VehicleController Inspector of the `Sport Coupe` prefab, with Advanced Settings expanded.

    `docs/img/components/vehicle-controller-inspector.png`

The vehicle gizmo in the Scene view shows the most relevant settings:

- Green: the frame joining the front and rear axles, the drive balance mark and the handling bias mark.
- Red: the brake balance mark. Orange: the tire friction balance mark.
- White cross: the parametric center of mass.
- Cyan cross: the application point of the aerodynamic forces, sized by **Aerodynamic Drag** and **Aerodynamic Downforce**.

!!! example "Image: Vehicle gizmo"

    The `Sport Coupe` in the Scene view with Gizmos on, showing the axle frame, balance marks, center of mass cross and aerodynamics cross.

    `docs/img/components/vehicle-controller-gizmo.png`

## Wheels

One element per wheel (`wheels`).

**Wheel Collider** (`wheelCollider`)
:   The `WheelCollider` of this wheel. Required.

**Wheel Transform** (`wheelTransform`)
:   Visual wheel mesh. The controller sets its position and rotation every frame from the suspension, the steering and the wheel spin, replacing the rotation the object had.

**Caliper Transform** (`caliperTransform`)
:   Optional brake caliper mesh. It follows the wheel position and the steering, but doesn't spin. The wheel may be a child of the caliper or a sibling, never its parent.

**Steer** (`steer`)
:   The wheel steers up to **Max Steer Angle**. Rear wheels marked Steer turn opposite to the front ones.

**Drive** (`drive`)
:   The wheel receives the drive force.

**Brake** (`brake`)
:   The wheel receives the brake force.

**Handbrake** (`handbrake`)
:   The wheel receives the handbrake.

Wheels at or ahead of the average position of all wheels are front wheels; the others are rear wheels. The balance settings and the center of mass use this split.

Disabling a `WheelCollider` or its GameObject hides its wheel and caliper meshes.

!!! example "Image: Wheels element"

    The Wheels array of the VehicleController Inspector with one element expanded, showing Wheel Collider, Wheel Transform, Caliper Transform and the four flags.

    `docs/img/components/vehicle-controller-wheels.png`

## Center of Mass

The controller sets `Rigidbody.centerOfMass` from these settings. Don't set it on the `Rigidbody`.

**Mode** (`centerOfMassMode`)
:   **Parametric**: from **Position** and **Height**. **Transform**: at the position of a Transform.

**Position** (`centerOfMassPosition`)
:   0.1 – 0.9. Longitudinal position between the rear axle (0) and the front axle (1). Parametric mode.

**Height** (`centerOfMassHeightOffset`)
:   m, -1 – 1. Height relative to the average height of the `WheelCollider` centers. Parametric mode.

**Transform** (`centerOfMassTransform`)
:   Transform in the vehicle placed at the center of mass. Transform mode.

The context menu **Convert Center of Mass from Transform to Parametric** turns a Transform setup into the equivalent Parametric values: see [Context menus](#context-menus).

## Vehicle Setup

**Max Speed Forward** (`maxSpeedForward`)
:   m/s. Speed at which the drive force reaches zero, following the curve in [Motor](#motor). Above it the drive wheels oppose the motion. The tooltip shows the value in km/h and mph. **Aerodynamic Drag** lowers the effective top speed.

**Max Speed Reverse** (`maxSpeedReverse`)
:   m/s. The same, in reverse.

**Tire friction** (`tireFriction`)
:   0 – 3. Friction coefficient of the tires. Tire force = friction × wheel load × ground grip. **Tire Friction** in [Vehicle Balance](#vehicle-balance) biases it front or rear.

**Anti-roll** (`antiRoll`)
:   0 – 1. Reduces body roll in corners and the tendency to roll over. At 1 the vehicle runs flat.

**Max Steer Angle** (`maxSteerAngle`)
:   Degrees, 0 – 89. Maximum angle of the wheels marked Steer.

**Aerodynamic Drag** (`aeroDrag`)
:   0 – 4. Drag coefficient: a force of `aeroDrag` × speed² (N, speed in m/s) opposing the velocity. Limits the effective top speed.

**Aerodynamic Downforce** (`aeroDownforce`)
:   0 – 2. Downforce coefficient: a force of `aeroDownforce` × speed² × the cosine of the angle between the vehicle's forward direction and its velocity, along the vehicle's down direction, applied while a wheel touches the ground. Adds grip at speed and compresses the suspension. In reverse it lifts the vehicle.

**Rolling resistance** (`rollingResistance`)
:   0 – 1. Ratio of **Max Brake Force** applied to each wheel without throttle input: all wheels when coasting, and also the wheels without **Drive** under throttle. The vehicle coasts to a stop faster with higher values.

Both aerodynamic forces are applied at the position set by **Aerodynamics** in [Vehicle Balance](#vehicle-balance), at the height of the center of mass.

## Motor

**Max Drive Force** (`maxDriveForce`)
:   N. Force per drive wheel at full throttle and zero speed. It decreases with speed as the graph shows. **Drive Balance** sets the share of front and rear wheels.

**Max Drive Slip** (`maxDriveSlip`)
:   m/s. Maximum slip of a drive wheel under throttle: how fast the tire may spin over the ground. A slipping tire loses sideways grip. Traction Control lowers this limit.

**Drive Force To Max Slip** (`driveForceToMaxSlip`)
:   N. Excess of drive force over the available tire force that takes the wheel to **Max Drive Slip**. Higher values build up wheel spin more progressively.

**Force Curve Shape** (`forceCurveShape`)
:   0 – 1. How the drive force decreases with speed. Above 0.5 the force holds longer at high speed; below 0.5 it drops earlier.

The graph below the motor settings plots the drive force per drive wheel (green, N) against speed (m/s), with **Max Speed Forward** as a dashed line.

Example, with the wheel going straight and Traction Control off:

- **Max Drive Force** 3000 N, **Drive Force To Max Slip** 1000 N, **Max Drive Slip** 5 m/s.
- The tire force available at the wheel (load × friction) is 2500 N.
- Full throttle from rest demands 3000 N: an excess of 500 N, half of **Drive Force To Max Slip**. The wheel slips at half of **Max Drive Slip**: 2.5 m/s.

## Brakes

**Max Brake Force** (`maxBrakeForce`)
:   N. Force per braked wheel at full brake. **Brake Balance** sets the share of front and rear wheels.

**Brake Force To Max Slip** (`brakeForceToMaxSlip`)
:   N. Excess of brake force over the available tire force that takes the wheel to its maximum brake slip.

**Brake Mode** (`brakeMode`)
:   How the maximum slip of the braked wheels is defined. **Slip**: a fixed slip, **Max Brake Slip**. **Ratio**: a ratio of the current speed, **Max Brake Ratio**.

**Max Brake Slip** (`maxBrakeSlip`)
:   m/s. Maximum slip of a braked wheel, at any speed. Slip mode.

**Max Brake Ratio** (`maxBrakeRatio`)
:   0 – 1. Maximum slip of a braked wheel as a ratio of its speed. 1 allows a full lock. Ratio mode.

**Handbrake Mode** (`handbrakeMode`)
:   The same as **Brake Mode**, for the handbrake.

**Max Handbrake Slip** (`maxHandbrakeSlip`)
:   m/s. Maximum slip of a wheel under the handbrake. Slip mode.

**Max Handbrake Ratio** (`maxHandbrakeRatio`)
:   0 – 1. Maximum slip under the handbrake as a ratio of the wheel speed. 1 allows a full lock. Ratio mode.

The handbrake uses **Max Brake Force** and **Brake Balance**. On a wheel marked both Brake and Handbrake, the larger of the two inputs applies, with the settings of its mode.

## Vehicle Balance

Front-rear balance of forces and handling. Below each setting the Inspector shows the resulting rear and front values; below **Handling Bias**, the oversteer or understeer percentage.

**Drive Balance** (`driveBalance`)
:   0 – 1. Share of **Max Drive Force** among the drive wheels. 0: rear only. 0.5: full force front and rear. 1: front only. Affects only the wheels marked Drive.

**Brake Balance** (`brakeBalance`)
:   0 – 1. Share of **Max Brake Force** between front and rear, as **Drive Balance** does. Applies to every braking force: brake, handbrake and **Rolling resistance**.

**Tire Friction** (`tireFrictionBalance`)
:   0.3 – 0.7. Front-rear bias of **Tire friction**. Above 0.5 the front gets more friction than the rear; 0.6 means front 120%, rear 80%.

**Aerodynamics** (`aeroBalance`)
:   0 – 1. Longitudinal position of the aerodynamic forces: 0 at the rear axle, 1 at the front axle. Downforce toward the rear adds stability at speed.

**Handling Bias** (`handlingBias`)
:   0 – 1. Additional oversteer (above 0.5) or understeer (below 0.5), shown as a percentage. 0.5 is neutral.

## Driving Aids

Each aid has a toggle and a slider with its strength, 0 – 1.

**Traction Control** (`tractionControl`, `tractionControlRatio`)
:   Limits the slip of the drive wheels under throttle. The slider moves the limit from **Max Drive Slip** (0) to almost none (1).

**Brake Assist** (`brakeAssist`, `brakeAssistRatio`)
:   Limits the slip of the braked wheels, preventing wheel lock. The slider moves the limit from the brake slip of **Brake Mode** (0) to almost none (1). Inactive while the handbrake input is equal or larger than the brake input.

**Steering Limit** (`steeringLimit`, `steeringLimitRatio`)
:   Reduces the maximum steering angle as speed grows, never below the angle between the vehicle heading and its velocity. Higher values limit more. Makes the vehicle stable at speed with keyboard steering.

**Steering Assist** (`steeringAssist`, `steeringAssistRatio`)
:   Steers the wheels toward the direction of travel when the vehicle slides. Helps to hold and recover drifts. Higher values steer more.

Steering Limit and Steering Assist work only driving forward, fading in from 0.1 to 3 m/s.

## Advanced Settings

Foldout, closed by default.

### Visual Wheels

**Wheel Update Rate** (`wheelUpdateRate`)
:   When the wheel and caliper meshes are updated. **OnUpdate**: every frame, smooth even in slow motion. **OnFixedUpdate**: every physics step; takes effect only with **Wheel Position Mode** Fast. **Disabled**: the meshes are never moved: no spin, suspension or steering.

**Wheel Position Mode** (`wheelPositionMode`)
:   How the visual wheel is placed on the ground. Doesn't affect the physics. **Accurate**: an additional raycast per wheel and frame. **Fast**: the contact reported by the `WheelCollider`.

!!! note "Disabled visual wheels"

    The tire marks and smoke of [VehicleTireEffects](vehicle-tire-effects.md) use the contact of the visual wheels. With **Wheel Update Rate** Disabled they don't appear.

### Wheel Contact

**Sleep Velocity** (`sleepVelocity`)
:   m/s, 0 – 0.5. Braked wheels moving slower than this sleep: they stay stationary. While the handbrake is applied, all wheels moving slower than this sleep, if any wheel is marked Handbrake.

**Default Ground Grip** (`defaultGroundGrip`)
:   Grip on surfaces without a ground material: no [GroundMaterialManager](ground-material-manager.md) in the scene, or a physics material not in its list.

**Default Ground Drag** (`defaultGroundDrag`)
:   Drag on surfaces without a ground material.

### Optimization & Debug { #optimization-and-debug }

**Disallow Runtime Changes** (`disallowRuntimeChanges`)
:   Skips the updates of the center of mass and the suspension on every physics step. Changes to the mass, the center of mass and the suspension then take effect only after disabling and enabling the component.

**Disable Steer Angle Correction** (`disableSteerAngleCorrection`)
:   Skips the correction that lets wheels point in directions other than the vehicle's forward direction. Enable it only if all wheels point forward.

**Show Collision Gizmos** (`showCollisionGizmos`)
:   Draws debug lines in the Scene view on collisions: red for impacts, cyan for drags, yellow for contact normals. Collisions are processed only with [VehicleAudio](vehicle-audio.md) or [VehicleDamage](vehicle-damage.md) in the vehicle, or [`processContacts`](#processcontacts) set from a script.

## Vehicle Controls

Foldout, closed by default. The inputs of the vehicle, written by [VehicleInput](vehicle-input.md) or by scripts. Exposed for tests in Play mode.

**Steer Input** (`steerInput`)
:   -1 – 1. -1 full left, 0 center, 1 full right.

**Throttle Input** (`throttleInput`)
:   -1 – 1. 1 full throttle forward, -1 full throttle in reverse.

**Brake Input** (`brakeInput`)
:   0 – 1. 1 full brake.

**Handbrake Input** (`handbrakeInput`)
:   0 – 1. 1 full handbrake.

On each wheel, throttle and brake combine into a single input: the brake input subtracts from the throttle input, and the wheel brakes when the result is negative.

## WheelCollider settings

Set these in each `WheelCollider`:

- **Radius**: m.
- **Suspension Distance**: m, the total suspension travel.
- **Suspension Spring > Spring**: N/m.
- **Suspension Spring > Damper**: N·s/m.
- **Center**: optional offset of the wheel origin.

The controller handles the rest:

- **Forward Friction** and **Sideways Friction**: overridden with zero stiffness. Tire grip comes from **Tire friction** and the ground materials.
- **Suspension Spring > Target Position**: set to 0.
- **Spring**: raised at runtime when it's too low to hold the vehicle, to an even share of the vehicle's weight per wheel divided by **Suspension Distance**.
- Motor torque and sprung mass: managed internally.
- **Mass**, **Wheel Damping Rate** and **Force App Point Distance** are left to Unity; the controller doesn't read them.

## Context menus

Two commands in the context menu of the component (the **⋮** button or a right-click on its header):

**Adjust WheelColliders to their meshes**
:   For each element of **Wheels** with **Wheel Collider** and **Wheel Transform**: places the `WheelCollider` at the wheel mesh, raised by half the **Suspension Distance** so the wheel rests at mid travel; copies the rotation of the wheel mesh; and sets **Radius** from the bounds of the meshes in the wheel Transform and its children. The wheel Transform axes must be aligned with the vehicle. The Console warns when the mesh isn't round along its vertical and forward axes.

**Convert Center of Mass from Transform to Parametric**
:   With a **Transform** assigned in [Center of Mass](#center-of-mass), sets **Position** and **Height** to the same point and switches **Mode** to Parametric.

## Guides

- [Create a vehicle from a 3D model](../guides/vehicles/create-vehicle.md)
- [Tuning basics](../guides/handling/tuning-basics.md)
- [Reference setups](../guides/handling/reference-setups.md)
- [Speed and acceleration](../guides/handling/speed-acceleration.md)
- [Grip and balance](../guides/handling/grip-balance.md)
- [Drift](../guides/handling/drift.md)
- [Brakes and driving aids](../guides/handling/brakes-aids.md)
- [Suspension and weight transfer](../guides/handling/suspension.md)

## API

`speed` { #speed }
:   `float`, read-only. m/s. Speed along the vehicle's forward direction, negative in reverse. Measured relative to the `Rigidbody` that most wheels stand on, such as a moving platform.

`absoluteSpeed` { #absolutespeed }
:   `float`, read-only. m/s. Magnitude of the velocity, relative to the same reference as [`speed`](#speed).

`speedAngle` { #speedangle }
:   `float`, read-only. Degrees, -180 – 180. Angle between the vehicle's forward direction and its velocity, positive to the right. Large values mean the vehicle is sliding.

`steerAngle` { #steerangle }
:   `float`, read-only. Degrees. Current steering angle of the front wheels marked Steer, after the driving aids. Positive to the right.

`wheelData` { #wheeldata }
:   [`WheelData`](#wheeldata-type)`[]`, read-only. Runtime state of each wheel, in the order of **Wheels**. Empty until the component is enabled.

`frontAxlePosition` { #frontaxleposition }
:   `Vector3`, read-only. World position of the middle of the front axle, at the average height of the `WheelCollider` centers.

`rearAxlePosition` { #rearaxleposition }
:   `Vector3`, read-only. World position of the middle of the rear axle.

`cachedTransform` { #cachedtransform }
:   `Transform`, read-only. The vehicle's Transform.

`cachedRigidbody` { #cachedrigidbody }
:   `Rigidbody`, read-only. The vehicle's `Rigidbody`.

`paused` { #paused }
:   `bool`. Stops the controller's own updates and keeps its internal state. The `Rigidbody` and the `WheelCollider`s keep running under physics. Meant for tools such as replays.

`SingleStep()` { #singlestep }
:   `void SingleStep()`. While [`paused`](#paused), advances the controller one physics step and one frame.

`ResetVehicle()` { #resetvehicle }
:   `void ResetVehicle()`. Puts the vehicle upright relative to the gravity with its current heading, 1.6 m above its position, with zero velocity. Does nothing while the component is disabled.

`invertVisualWheelSpinDirection` { #invertvisualwheelspindirection }
:   `bool`. Reverses the spin direction of the wheel meshes.

`onImpact` { #onimpact }
:   [`OnImpact`](#onimpact-type). Delegate invoked on impacts. Requires [`processContacts`](#processcontacts). Impacts within [`impactInterval`](#impactinterval) are averaged into a single call. Inside the handler, [`current`](#current) is the vehicle that sent it.

`OnImpact` { #onimpact-type }
:   `delegate void OnImpact()`. Type of [`onImpact`](#onimpact).

`current` { #current }
:   `static VehicleController`. The vehicle invoking [`onImpact`](#onimpact), during the call only. `null` otherwise.

`processContacts` { #processcontacts }
:   `bool`. Enables the processing of collisions into impacts and drags. `VehicleAudio` and `VehicleDamage` set it to `true`.

`localImpactPosition` { #localimpactposition }
:   `Vector3`, read-only. Average position of the impact, in the vehicle's local space. Valid inside the [`onImpact`](#onimpact) handler.

`localImpactVelocity` { #localimpactvelocity }
:   `Vector3`, read-only. m/s. Average relative velocity of the impact, in the vehicle's local space. Valid inside the [`onImpact`](#onimpact) handler.

`isHardImpact` { #ishardimpact }
:   `bool`, read-only. `false` when the impacted surfaces with surface type Soft outnumber those with Hard. Surfaces without a ground material don't count. Valid inside the [`onImpact`](#onimpact) handler.

`localDragPosition` { #localdragposition }
:   `Vector3`, read-only. Position of the current drag (the body scraping along a surface), in the vehicle's local space.

`localDragVelocity` { #localdragvelocity }
:   `Vector3`, read-only. m/s. Velocity of the current drag, in the vehicle's local space. Fades to zero when the drag ends.

`isHardDrag` { #isharddrag }
:   `bool`, read-only. `false` when the dragged surface has a ground material of surface type Soft.

`impactThreeshold` { #impactthreeshold }
:   `float`. m/s. Classifies each contact by the velocity of the body against the contact normal: moving into the surface faster than this is an impact. Within this speed either way, it's a drag. Moving away faster, it's ignored. A collision that starts faster than [`impactMinSpeed`](#impactminspeed) is always an impact.

`impactInterval` { #impactinterval }
:   `float`. Seconds. Minimum time between two [`onImpact`](#onimpact) calls.

`impactIntervalRandom` { #impactintervalrandom }
:   `float`. 0 – 1. Random variation of [`impactInterval`](#impactinterval), as a ratio of it.

`impactMinSpeed` { #impactminspeed }
:   `float`. m/s. Relative speed above which a new collision is an impact.

`useCustomGravity` { #usecustomgravity }
:   `bool`. The controller uses [`customGravity`](#customgravity) instead of `Physics.gravity`. Set by [CustomGravity](custom-gravity.md).

`customGravity` { #customgravity }
:   `Vector3`. m/s². Gravity used by the controller when [`useCustomGravity`](#usecustomgravity) is `true`. The controller doesn't apply it to the `Rigidbody`.

`RaycastOthers()` { #raycastothers }
:   `Vector3 RaycastOthers(Vector3 from, Vector3 to, int layerMask = Physics.DefaultRaycastLayers)`. Raycast from `from` to `to` that ignores the vehicle's own colliders and triggers. Returns the hit point, or `to` when nothing is hit.

`SphereRaycastOthers()` { #sphereraycastothers }
:   `float SphereRaycastOthers(Vector3 origin, Vector3 direction, float radius, float maxDistance, int layerMask = Physics.DefaultRaycastLayers)`. Sphere cast that ignores the vehicle's own colliders and triggers. Returns the hit distance, or `maxDistance` when nothing is hit.

`GetSidewaysForceAppPoint()` { #getsidewaysforceapppoint }
:   `Vector3 GetSidewaysForceAppPoint(WheelData wd, Vector3 contactPoint)`. World point where the sideways tire force of the wheel is applied, after **Anti-roll** and **Handling Bias**.

`GetBalancedValue()` { #getbalancedvalue }
:   `static float GetBalancedValue(float value, float bias, float positionRatio)`. The front-rear balance used by **Tire Friction** and **Aerodynamics**. `positionRatio` is 1 for front, 0 for rear. Bias 0 gives rear 2 × `value`, front 0; bias 0.5 gives `value` to both; bias 1 gives rear 0, front 2 × `value`.

`GetRampBalancedValue()` { #getrampbalancedvalue }
:   `static float GetRampBalancedValue(float value, float bias, float positionRatio)`. The front-rear balance used by **Drive Balance** and **Brake Balance**. Bias 0 gives rear `value`, front 0; bias 0.5 gives `value` to both; bias 1 gives rear 0, front `value`.

`debugText` { #debugtext }
:   `string`. Text that [VehicleTelemetry](vehicle-telemetry.md) shows when it's not empty.

`RpmToW` { #rpmtow }
:   `const float`. Converts rpm to rad/s.

`WToRpm` { #wtorpm }
:   `const float`. Converts rad/s to rpm.

`CenterOfMassMode` { #centerofmassmode }
:   Enum. Values of **Mode** in [Center of Mass](#center-of-mass):

    - `Transform`: the center of mass is at **Transform** (`centerOfMassTransform`).
    - `Parametric`: the center of mass comes from **Position** and **Height**.

`BrakeMode` { #brakemode }
:   Enum. Values of **Brake Mode** and **Handbrake Mode** in [Brakes](#brakes):

    - `Slip`: the maximum slip is a fixed slip in m/s.
    - `Ratio`: the maximum slip is a ratio of the wheel speed.

`UpdateRate` { #updaterate }
:   Enum. Values of **Wheel Update Rate** in [Visual Wheels](#visual-wheels):

    - `OnUpdate`: the wheel meshes are updated every frame.
    - `OnFixedUpdate`: the wheel meshes are updated every physics step, with **Wheel Position Mode** Fast.
    - `Disabled`: the wheel meshes are never updated.

`PositionMode` { #positionmode }
:   Enum. Values of **Wheel Position Mode** in [Visual Wheels](#visual-wheels):

    - `Accurate`: the visual wheel contact comes from an additional raycast per wheel and frame.
    - `Fast`: the visual wheel contact is the one the `WheelCollider` reports.

### `Wheel`

Serializable class of each element of [Wheels](#wheels), the element type of `wheels`: `wheelCollider`, `wheelTransform`, `caliperTransform`, `steer`, `drive`, `brake`, `handbrake`.

### `WheelData` { #wheeldata-type }

Runtime state of a wheel, in [`wheelData`](#wheeldata). Updated every physics step.

`wheel` { #wheeldata-wheel }
:   [`Wheel`](#wheel). The element of **Wheels** of this wheel.

`collider` { #wheeldata-collider }
:   `WheelCollider`. The wheel's `WheelCollider`.

`transform` { #wheeldata-transform }
:   `Transform`. The Transform of the `WheelCollider`.

`positionRatio` { #wheeldata-positionratio }
:   `float`. 1 for a front wheel, 0 for a rear wheel.

`steerAngle` { #wheeldata-steerangle }
:   `float`. Degrees. Steering angle of this wheel. Opposite to [`steerAngle`](#steerangle) on rear wheels.

`grounded` { #wheeldata-grounded }
:   `bool`. The wheel touches the ground.

`hit` { #wheeldata-hit }
:   `WheelHit`. Contact of the wheel. While not grounded, `point` and `normal` describe the wheel at full suspension extension.

`groundMaterial` { #wheeldata-groundmaterial }
:   `GroundMaterial`. Ground material under the wheel, `null` if none. Keeps its last value while the wheel is in the air. Without a [GroundMaterialManager](ground-material-manager.md) in the scene, a script may assign it.

`suspensionCompression` { #wheeldata-suspensioncompression }
:   `float`. 0 – 1. 0 fully extended or not grounded, 1 fully compressed.

`downforce` { #wheeldata-downforce }
:   `float`. N. Load on the wheel from the suspension. 0 while not grounded.

`downforceRatio` { #wheeldata-downforceratio }
:   `float`. Load on the wheel relative to an even share of the vehicle's weight. 1 on every wheel of a balanced vehicle at rest.

`velocity` { #wheeldata-velocity }
:   `Vector3`. m/s. Velocity of the contact point over the ground, in world space, along the contact surface.

`localVelocity` { #wheeldata-localvelocity }
:   `Vector2`. m/s. Velocity of the contact point over the ground: `x` sideways, `y` forward.

`isBraking` { #wheeldata-isbraking }
:   `bool`. The wheel is braking: brake, handbrake or **Rolling resistance**.

`finalInput` { #wheeldata-finalinput }
:   `float`. Input of the wheel after combining throttle, brake, handbrake and **Rolling resistance**. Brake input, 0 – 1, while [`isBraking`](#wheeldata-isbraking); otherwise drive input, -1 – 1.

`tireSlip` { #wheeldata-tireslip }
:   `Vector2`. m/s. Slip of the tire over the ground: `x` sideways, `y` forward.

`combinedTireSlip` { #wheeldata-combinedtireslip }
:   `float`. m/s. Magnitude of [`tireSlip`](#wheeldata-tireslip), with the sideways slip weighted by the slip angle.

`tireForce` { #wheeldata-tireforce }
:   `Vector2`. N. Force of the tire on the vehicle: `x` sideways, `y` forward.

`dragForce` { #wheeldata-dragforce }
:   `Vector2`. N. Resistance of the ground from the drag of its ground material: `x` sideways, `y` forward.

`angularVelocity` { #wheeldata-angularvelocity }
:   `float`. rad/s. Spin rate of the wheel.

`angularPosition` { #wheeldata-angularposition }
:   `float`. Radians, −2π – 2π. Spin angle of the wheel mesh. Negative after the wheel spins backward.

`visualGrounded` { #wheeldata-visualgrounded }
:   `bool`. The visual wheel touches the ground, as placed by **Wheel Position Mode**. Not updated with **Wheel Update Rate** Disabled.

`visualHit` { #wheeldata-visualhit }
:   `RaycastHit`. Contact of the visual wheel. `point` and `normal` are valid while [`visualGrounded`](#wheeldata-visualgrounded).

`visualHitCollider` { #wheeldata-visualhitcollider }
:   `Collider`. Collider under the visual wheel.
