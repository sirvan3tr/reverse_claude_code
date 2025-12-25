async function XM2(A, Q) {
    if (!Q || !vY1(oVA(Q))) return "no_check_needed";
    if (!GM2(A, Q)) return "no_check_needed";
    if (!mhA()) return "no_check_needed";
    return n("tengu_managed_settings_security_dialog_shown", {}), new Promise((B) => {
        (async () => {
            let {
                unmount: G
            } = await c3(zV0.default.createElement(C5, null, zV0.default.createElement(YM2, {
                settings: Q,
                onAccept: () => {
                    n("tengu_managed_settings_security_dialog_accepted", {}), G(), B("approved")
                },
                onReject: () => {
                    n("tengu_managed_settings_security_dialog_rejected", {}), G(), B("rejected")
                }
            })), {
                exitOnCtrlC: !1
            })
        })()
    })
}

