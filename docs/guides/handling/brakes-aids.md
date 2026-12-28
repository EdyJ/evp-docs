# Brakes and driving aids

Set the braking power, how the wheels slide or lock when braking, and the driving aids, in the **Brakes** and **Driving Aids** parameters of `VehicleController`.

## Brake force

**Max Brake Force**
:   N. Brake force per wheel marked **Brake**, at full brake input.

**Brake Balance**
:   0 – 1. Front and rear share of **Max Brake Force**: 0 rear only, 0.5 full force at both ends, 1 front only. The line below shows the resulting force. The shipped vehicles use 0.5 – 0.9.

**Rolling resistance**
:   0 – 1. Share of the brake force applied when there is no throttle and no brake input. Sets how fast the vehicle coasts to a stop.

Braking is limited by the grip: past it, more force only makes the wheels slide.

## Wheel slip when braking

**Brake Mode** sets how far a braked wheel may slide over the ground:

- **Slip**: up to **Max Brake Slip** (m/s), at any speed. The brakes react the same at any speed.
- **Ratio**: up to **Max Brake Ratio** (0 – 1) of the current speed. 1 allows a full lock, as real brakes do.

**Brake Force To Max Slip** (N) is the excess of brake force over the grip that takes the wheel to that limit.

## Handbrake

The wheels marked **Handbrake** brake with the handbrake input, with their own mode: **Handbrake Mode**, with **Max Handbrake Slip** or **Max Handbrake Ratio**. The force is the same as the brakes: **Max Brake Force** balanced by **Brake Balance**. On a wheel marked both **Brake** and **Handbrake**, the larger of the two inputs selects the mode.

### The handbrake doesn't lock the wheels

**Symptom:** the handbrake slows the vehicle slowly, or the rear wheels keep rolling.

**Cause:** one or more of:

- **Handbrake Mode** is Slip: the wheels slide at most **Max Handbrake Slip** over the ground, so they keep turning at speed.
- A high **Brake Balance** leaves little force at the rear: 0.9 gives the rear wheels 20% of **Max Brake Force**.
- The wheels you expect to lock aren't marked **Handbrake**.

**Fix:** set **Handbrake Mode** to Ratio and **Max Handbrake Ratio** to 1, as in `Sport Coupe`. Lower **Brake Balance**, or raise **Max Brake Force**. Check the **Handbrake** flags in **Wheels**.

## Driving aids

Each aid has a ratio from 0 to 1, from no effect to full effect.

**Traction Control**
:   Limits the slip of the drive wheels under throttle. Ratio 1 allows almost none.

**Brake Assist**
:   Limits the slip of the braked wheels, like an anti-lock system. Ratio 1 allows almost none. Applies to the brake input, not to the handbrake.

**Steering Limit**
:   Reduces the maximum steering angle as speed grows. Higher ratios limit more. The limit never goes below the angle at which the vehicle is sliding, so you can still counter-steer.

**Steering Assist**
:   Steers the wheels toward the direction of travel when the vehicle slides. Helps to hold and recover slides. On by default.

## Common setups

| Goal | Setup |
|---|---|
| Easy to drive with a keyboard | All four aids on, as in `Sport Coupe` |
| Raw, no assists | All four off. Expect wheelspin and lock-ups |
| Stable braking in turns | **Brake Assist** on. **Brake Balance** toward the front if the rear comes around |
| Handbrake turns | **Handbrake** on the rear wheels only, **Handbrake Mode** Ratio, **Max Handbrake Ratio** 1 |
| Handbrake slides for drifting | **Handbrake Mode** Slip, **Max Handbrake Slip** 2, as in `Sport Coupe Drift` |
