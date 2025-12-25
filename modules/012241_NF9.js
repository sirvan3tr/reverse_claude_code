async function NF9(A, Q, B, G) {
    if (F0(!1) || process.env.IS_DEMO) return !1;
    let Z = b1(),
        Y = !1;
    if (!Z.theme || !Z.hasCompletedOnboarding) Y = !0, await Promise.all([$I(), sZ0()]), await new Promise(async (J) => {
        let {
            unmount: X
        } = await c3(b5.default.createElement(C5, {
            onChangeAppState: Jp
        }, b5.default.createElement(EH9, {
            onDone: async () => {
                qF9(), X(), await $I(), J()
            }
        })), {
            exitOnCtrlC: !1
        })
    });
    if (A !== "bypassPermissions" && process.env.CLAUBBIT !== "true") {
        let J = uZ(!1);
        await new Promise(async (I) => {
            let {
                unmount: W
            } = await c3(b5.default.createElement(C5, null, b5.default.createElement(SH9, {
                commands: B,
                onDone: async () => {
                    if (W(), !J) await $I();
                    I()
                }
            })), {
                exitOnCtrlC: !1
            })
        }), LD1(), TFA(), kV();
        let {
            errors: X
        } = VS();
        if (X.length === 0) await ZD9();
        if (await pY2()) await new Promise(async (I) => {
            let {
                unmount: W
            } = await c3(b5.default.createElement(C5, null, b5.default.createElement(JH1, {
                onDone: () => {
                    W(), I()
                },
                isStandaloneDialog: !0
            })), {
                exitOnCtrlC: !1
            })
        })
    }
    if (C6A(), XR0(), await rKA()) await new Promise(async (J) => {
        let {
            unmount: X
        } = await c3(b5.default.createElement(C5, null, b5.default.createElement(gH1, {
            showIfAlreadyViewed: !1,
            location: Y ? "onboarding" : "policy_update_modal",
            onDone: async (I) => {
                if (I === "escape") {
                    n("tengu_grove_policy_exited", {}), c6(0);
                    return
                }
                if (X(), I !== "skip_rendering") await $I();
                J()
            }
        })), {
            exitOnCtrlC: !1
        })
    });
    if (process.env.ANTHROPIC_API_KEY) {
        let J = LN(process.env.ANTHROPIC_API_KEY);
        if ($D1(J) === "new") await new Promise(async (I) => {
            let {
                unmount: W
            } = await c3(b5.default.createElement(C5, {
                onChangeAppState: Jp
            }, b5.default.createElement(cD1, {
                customApiKeyTruncated: J,
                onDone: async () => {
                    W(), await $I(), I()
                }
            })), {
                exitOnCtrlC: !1
            })
        })
    }
    if ((A === "bypassPermissions" || Q) && !b1().bypassPermissionsModeAccepted) await new Promise(async (J) => {
        let {
            unmount: X
        } = await c3(b5.default.createElement(C5, null, b5.default.createElement(zD9, {
            onAccept: () => {
                X(), J()
            }
        })))
    });
    if (G && !b1().hasCompletedClaudeInChromeOnboarding) await new Promise(async (J) => {
        let {
            unmount: X
        } = await c3(b5.default.createElement(C5, null, b5.default.createElement($D9, {
            onDone: () => {
                X(), J()
            }
        })))
    });
    return Y
}
