var L59 = O(() => {
    bA();
    p8();
    U59();
    PX();
    N0();
    KZ();
    m9();
    ckA();
    K2();
    u6();
    m6();
    R4 = l(JA(), 1);
    a47 = {
        type: "local-jsx",
        name: "ide",
        description: "Manage IDE integrations and show status",
        isEnabled: () => !0,
        isHidden: !1,
        argumentHint: "[open]",
        async call(A, Q, B) {
            n("tengu_ext_ide_command", {}), v9("ide-integration");
            let {
                options: {
                    dynamicMcpConfig: G
                },
                onChangeDynamicMcpConfig: Z
            } = Q, Y = await LTA(!0);
            if (Y.length === 0 && Q.onInstallIDEExtension && !yK()) {
                let K = Q50(),
                    V = (H) => {
                        if (Q.onInstallIDEExtension)
                            if (Q.onInstallIDEExtension(H), XP(H)) A(`Installed plugin to ${V1.bold(oH(H))}
Please ${V1.bold("restart your IDE")} completely for it to take effect`);
                            else A(`Installed extension to ${V1.bold(oH(H))}`)
                    };
                if (K.length > 1) return R4.default.createElement(n47, {
                    runningIDEs: K,
                    onSelectIDE: V,
                    onDone: () => {
                        A("No IDE selected.", {
                            display: "system"
                        })
                    }
                });
                else if (K.length === 1) {
                    let H = K[0];
                    return R4.default.createElement(() => {
                        return R4.useEffect(() => {
                            V(H)
                        }, []), null
                    }, null)
                }
            }
            let J = Y.filter((K) => K.isValid),
                X = Y.filter((K) => !K.isValid),
                I = await i47(J, G);
            return R4.default.createElement(l47, {
                availableIDEs: J,
                unavailableIDEs: X,
                selectedIDE: I,
                onClose: () => A("IDE selection cancelled", {
                    display: "system"
                }),
                onSelect: async (K) => {
                    try {
                        if (!Z) {
                            A("Error connecting to IDE.");
                            return
                        }
                        let V = {
                            ...G || {}
                        };
                        if (I) delete V.ide;
                        if (!K) A(I ? `Disconnected from ${I.name}.` : "No IDE selected.");
                        else {
                            let H = K.url;
                            V.ide = {
                                type: H.startsWith("ws:") ? "ws-ide" : "sse-ide",
                                url: H,
                                ideName: K.name,
                                authToken: K.authToken,
                                ideRunningInWindows: K.ideRunningInWindows,
                                scope: "dynamic"
                            }, A(`Connected to ${K.name}.`)
                        }
                        Z(V)
                    } catch (V) {
                        A("Error connecting to IDE.")
                    }
                }
            })
        },
        userFacingName() {
            return "ide"
        }
    }, N59 = a47
});
