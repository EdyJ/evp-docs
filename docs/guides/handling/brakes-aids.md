# Brakes and driving aids

Set the braking power, how the wheels slide or lock when braking, and the driving aids, in the [Brakes](../../components/vehicle-controller.md#brakes) and [Driving Aids](../../components/vehicle-controller.md#driving-aids) groups of `VehicleController`.

## Brake force

- **Max Brake Force**, in [Brakes](../../components/vehicle-controller.md#brakes), applies to each wheel marked **Brake**. **Brake Balance**, in [Vehicle Balance](../../components/vehicle-controller.md#vehicle-balance), shares it between front and rear. The shipped vehicles use a **Brake Balance** of 0.5 to 0.9.
- **Rolling resistance**, in [Vehicle Setup](../../components/vehicle-controller.md#vehicle-setup): raise it for the vehicle to coast to a stop sooner.

Braking is limited by the grip: past it, more force only makes the wheels slide.

## Wheel slip when braking

**Brake Mode**, in [Brakes](../../components/vehicle-controller.md#brakes), sets how far a braked wheel may slide over the ground.

- Brakes that react the same at any speed: **Brake Mode** Slip, as the Sport Coupe vehicles with **Max Brake Slip** 2.
- Brakes that lock the wheels fully, as real brakes do: **Brake Mode** Ratio with **Max Brake Ratio** 1, as the L200 vehicles.
- Wheel lock that builds up more progressively: raise **Brake Force To Max Slip**.

## Handbrake

The wheels marked **Handbrake** brake with the handbrake input, with the force of the brakes and their own mode in [Brakes](../../components/vehicle-controller.md#brakes): **Handbrake Mode**, with **Max Handbrake Slip** or **Max Handbrake Ratio**.

If the handbrake doesn't lock the wheels, set **Handbrake Mode** to Ratio and **Max Handbrake Ratio** to 1, as in `Sport Coupe`: see [Troubleshooting](../../faq/troubleshooting.md#the-handbrake-doesnt-lock-the-wheels).

## Driving aids

**Traction Control**, **Brake Assist**, **Steering Limit** and **Steering Assist**, in [Driving Aids](../../components/vehicle-controller.md#driving-aids), each have a toggle and a ratio, from no effect to full effect. The `Sport Coupe` has all four on.

## Common setups

The parameters are in the [Brakes](../../components/vehicle-controller.md#brakes), [Vehicle Balance](../../components/vehicle-controller.md#vehicle-balance) and [Driving Aids](../../components/vehicle-controller.md#driving-aids) groups, and **Handbrake** in each element of [Wheels](../../components/vehicle-controller.md#wheels).

| Goal | Setup |
|---|---|
| Easy to drive with a keyboard | All four aids on, as in `Sport Coupe` |
| Raw, no assists | All four off. Expect wheelspin and lock-ups |
| Stable braking in turns | **Brake Assist** on. **Brake Balance** toward the front if the rear comes around |
| Handbrake turns | **Handbrake** on the rear wheels only, **Handbrake Mode** Ratio, **Max Handbrake Ratio** 1 |
| Handbrake slides for drifting | **Handbrake Mode** Slip, **Max Handbrake Slip** 2, as in `Sport Coupe Drift` |
