async function Vo8(A, Q, B = {}) {
    try {
        let G = await Wi({
                model: B.model
            }),
            Z = {
                event_name: Q,
                event_id: MYB(),
                core_metadata: G,
                user_metadata: u1A(!0),
                event_metadata: B
            },
            Y = Ug();
        if (Y) Z.user_id = Y;
        A.emit({
            body: Q,
            attributes: Z
        })
    } catch (G) {}
}

