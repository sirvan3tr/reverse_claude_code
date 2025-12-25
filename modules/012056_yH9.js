async function yH9(A) {
    await new Promise(async (Q) => {
        let {
            unmount: B
        } = await c3($6A.default.createElement(C5, null, $6A.default.createElement(NW7, {
            settingsErrors: A,
            onContinue: () => {
                B(), Q()
            },
            onExit: () => {
                B(), c6(1)
            }
        })), {
            exitOnCtrlC: !1
        })
    })
}
