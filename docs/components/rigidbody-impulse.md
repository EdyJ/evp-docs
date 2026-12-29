# RigidbodyImpulse

Gives a rigidbody an instant velocity change each time an action is pressed. Goes on the GameObject with the `Rigidbody`. In the demo scene `The City - Multiple vehicles`, the `BigStone` GameObject has it.

!!! example "Image: RigidbodyImpulse Inspector"

    The RigidbodyImpulse Inspector of `BigStone` in `The City - Multiple vehicles`.

    `docs/img/components/rigidbody-impulse-inspector.png`

**Velocity** (`velocity`)
:   m/s. Velocity added per press, regardless of the mass.

**Direction** (`direction`)
:   Direction of the velocity change, in world space.

## Input Actions

The field is an `InputActionReference`. The action is enabled when the component is enabled. An empty action does nothing.

**Impulse Action** (`impulseAction`)
:   Button. Applies the velocity change in the next physics step.

While the action field is empty, the Inspector shows an Info message with an **Assign default actions** button. The button fills the field with `Tools/Impulse` of `Assets/EVP6/Settings/EVP Input Actions.inputactions`.

The default bindings are listed in [Demo scenes and controls](../get-started/demo-scenes.md#tools).

## API

`RigidbodyImpulse` has no public members other than its Inspector fields.
