async function Ix5(A) {
    let Q = await FH0();
    if (Q.size > 0) n("tengu_teleport_errors_detected", {
        error_types: Array.from(Q).join(","),
        errors_ignored: Array.from(A || []).join(",")
    }), await new Promise(async (B) => {
        let {
            unmount: G
        } = await c3(zH0.default.createElement(C5, null, zH0.default.createElement(zJ1, {
            errorsToIgnore: A,
            onComplete: () => {
                n("tengu_teleport_errors_resolved", {
                    error_types: Array.from(Q).join(",")
                }), G(), B()
            }
        })), {
            exitOnCtrlC: !1
        })
    })
}
