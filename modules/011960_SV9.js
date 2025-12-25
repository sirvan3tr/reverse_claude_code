async function SV9({
    error: A
}) {
    let Q = {
        exitOnCtrlC: !1,
        theme: AW7
    };
    await new Promise(async (B) => {
        let {
            unmount: G
        } = await c3(dz.default.createElement(C5, null, dz.default.createElement(eI7, {
            filePath: A.filePath,
            errorDescription: A.message,
            onExit: () => {
                G(), B(), process.exit(1)
            },
            onReset: () => {
                jA().writeFileSync(A.filePath, JSON.stringify(A.defaultConfig, null, 2), {
                    flush: !1,
                    encoding: "utf8"
                }), G(), B(), process.exit(0)
            }
        })), Q)
    })
}
