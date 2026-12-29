# Brake lights, steering wheel and nitro

`VehicleVisualEffects` turns the steering wheel and switches the brake lights. `VehicleNitro` pushes the vehicle forward on demand. Both go on the vehicle root.

## Brake lights

`VehicleVisualEffects` swaps one material slot of a renderer between an off and an on material. The model needs the brake lights in their own material slot. The fields are in [Brake lights](../../components/vehicle-visual-effects.md#brake-lights).

1. Add **VehicleVisualEffects** to the vehicle root.
2. Drag the renderer that has the brake lights onto **Brakes Renderer**.
3. Set **Brakes Material Index** to the slot of the brake lights in that renderer's **Materials** list, counting from 0.
4. Assign **Brakes Off Material**, the material of the lights off, and **Brakes On Material**, a bright or emissive one.
5. Enter Play mode and brake.

!!! example "Image: Brake lights on and off"

    The rear of the Sport Coupe side by side: brake lights off, and on while braking.

    `docs/img/guides/brake-lights.png`

The lights are on while the brake input is above 0.05. **Brake Hold** keeps the brake applied at a stop, so the lights stay on ([Player input options](../input/player-input.md#brake-hold)).

## Steering wheel

1. Drag the steering wheel transform onto **Steering Wheel** of `VehicleVisualEffects`, in [Steering wheel](../../components/vehicle-visual-effects.md#steering-wheel).
2. Set **Degrees Of Rotation** to the lock-to-lock rotation. The Sport Coupe vehicles use 540, the `Bus` 900.

The steering wheel turns around its local Z axis, following the steering angle of the wheels. Its pivot must be at its center, with Z along the steering column.

## Nitro

1. Add **VehicleNitro** to the vehicle root.
2. Set **Mode**, **Value** and **Max Velocity**: see [VehicleNitro](../../components/vehicle-nitro.md).
3. Enter Play mode and press <kbd>N</kbd> (gamepad Button West).

- Boost while the button is held: **Mode** Acceleration.
- One speed kick per press: **Mode** Impulse.

The Nitro action of `VehicleInput` drives it ([Demo scenes and controls](../../get-started/demo-scenes.md#controls)). The push acts along the vehicle's forward direction, also in the air. No package vehicle has `VehicleNitro`.

## See also

- [VehicleVisualEffects](../../components/vehicle-visual-effects.md)
- [VehicleNitro](../../components/vehicle-nitro.md)
