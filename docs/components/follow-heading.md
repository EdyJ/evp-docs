# FollowHeading

Steers the vehicle toward a compass heading. Goes on the vehicle root, with `VehicleController`.

Every physics step it adds to the vehicle's [`steerInput`](vehicle-controller.md#vehicle-controls) a steering proportional to the heading error, reaching full steering at the **Max Steer Angle** of the vehicle. It adds to the input, so the vehicle needs a component that writes `steerInput` every physics step before it, such as [VehicleInput](vehicle-input.md); `FollowHeading` adds its correction on top. Without one, the correction keeps accumulating.

!!! example "Image: FollowHeading Inspector"

    The FollowHeading Inspector with its default values.

    `docs/img/components/follow-heading-inspector.png`

**Heading** (`heading`)
:   Degrees, −180 – 180. Heading to follow. 0 is world +Z ("north"); positive values turn clockwise, seen from above.

## Execution order

`FollowHeading` must run after `VehicleInput` and before the default time, where `VehicleController` runs:

1. `EVP.VehicleInput`
2. `FollowHeading`
3. Default Time

The package sets this order in the scripts' import settings: −500 for `VehicleInput`, −200 for `FollowHeading`. A script that writes `steerInput` in place of `VehicleInput` must also run before `FollowHeading`.

## Guides

- [AI drivers and path following](../scripting/recipes/ai-drivers.md)

## API

`FollowHeading` has no public members other than its Inspector fields.
