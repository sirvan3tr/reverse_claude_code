async function ZD9() {
    let {
        servers: A
    } = $W("project"), Q = Object.keys(A).filter((B) => p51(B) === "pending");
    if (Q.length === 0) return;
    await new Promise(async (B) => {
        let G = () => {
            process.stdout.write("\x1B[2J\x1B[3J\x1B[H", () => {
                B()
            })
        };
        if (Q.length === 1 && Q[0] !== void 0) {
            let Z = await c3(vfA.default.createElement(C5, null, vfA.default.createElement(BD9, {
                serverName: Q[0],
                onDone: () => {
                    Z.unmount?.(), G()
                }
            })), {
                exitOnCtrlC: !1
            })
        } else {
            let Z = await c3(vfA.default.createElement(C5, null, vfA.default.createElement(AD9, {
                serverNames: Q,
                onDone: () => {
                    Z.unmount?.(), G()
                }
            })), {
                exitOnCtrlC: !1
            })
        }
    })
}
