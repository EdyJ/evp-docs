# Brake lights, steering wheel and nitro

`VehicleVisualEffects` turns the steering wheel and switches the brake lights. `VehicleNitro` pushes the vehicle forward on demand. Both go on the vehicle root.

## Brake lights

`VehicleVisualEffects` swaps one material slot of a renderer between an off and an on material. The model needs the brake lights in their own material slot.

1. Add **VehicleVisualEffects** to the vehicle root.
2. Drag the renderer that has the brake lights onto **Brakes Renderer**.
3. Set **Brakes Material Index** to the slot of the brake lights in that renderer's **Materials** list, counting from 0.
4. Assign **Brakes Off Material**, the material of the lights off, and **Brakes On Material**, a bright or emissive one.
5. Enter Play mode and brake.

!!! example "Image: Brake lights on and off"

    The rear of the Sport Coupe side by side: brake lights off, and on while braking.

    `docs/img/guides/brake-lights.png`

The lights are on while the brake input is above 0.05. **Brake Hold** keeps the brake applied at a stop, so the lights stay on ([Player input options](../input/player-input.md)).

## Steering wheel

1. Drag the steering wheel transform onto **Steering Wheel** of `VehicleVisualEffects`.
2. Set **Degrees Of Rotation**, the lock-to-lock rotation. Default 420. The Sport Coupe uses 540.

The steering wheel turns around its local Z axis, following the steering angle of the wheels: half of **Degrees Of Rotation** to each side at full lock. Its pivot must be at its center, with Z along the steering column.

## Nitro

1. Add **VehicleNitro** to the vehicle root.
2. Set **Mode**, **Value** and **Max Velocity**.
3. Enter Play mode and press <kbd>N</kbd> (gamepad Button West).

**Mode**
:   Acceleration: pushes forward while the button is held. Impulse: one speed kick per press.

**Value**
:   m/s² in Acceleration, the forward acceleration. m/s in Impulse, the speed added per press. Default 10.

**Max Velocity**
:   m/s. No boost above this speed. Default 50.

The Nitro action of `VehicleInput` drives it ([Bindings, gamepads and steering wheels](../input/bindings.md)). The push acts along the vehicle's forward direction, also in the air. No package vehicle has `VehicleNitro`.

## See also

- [VehicleVisualEffects](../../components/vehicle-visual-effects.md)
- [VehicleNitro](../../components/vehicle-nitro.md)
