async function DF9() {
    return k("selectAndResumeTeleportTask: Starting teleport flow..."), new Promise(async (A) => {
        let {
            unmount: Q
        } = await c3(YE.default.createElement(C5, null, YE.default.createElement(kK7, {
            onComplete: (B) => {
                Q(), A(B)
            },
            onCancel: () => {
                Q(), A(null)
            },
            onError: (B, G) => {
                process.stderr.write(G ? G + `
` : `Error: ${B}
`), Q(), A(null)
            },
            source: "cliArg"
        })), {
            exitOnCtrlC: !1
        })
    })
}
