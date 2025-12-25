var dY9 = O(() => {
    uH1();
    sKA();
    N0();
    V2();
    ibA = l(JA(), 1), DG7 = {
        type: "local-jsx",
        name: "privacy-settings",
        description: "View and update your privacy settings",
        isEnabled: () => {
            return YsA()
        },
        isHidden: !1,
        async call(A) {
            if (!await rKA()) return A(uY9), null;
            let [B, G] = await Promise.all([oKA(), ko()]);
            if (B === null) return A(uY9), null;
            async function Z(J) {
                if (J === "escape" || J === "defer") {
                    A("Privacy settings dialog dismissed", {
                        display: "system"
                    });
                    return
                }
                await Y()
            }
            async function Y() {
                let J = await oKA();
                if (J === null) {
                    A("Unable to retrieve updated privacy settings", {
                        display: "system"
                    });
                    return
                }
                let X = J.grove_enabled ? "true" : "false";
                if (A(`"Help improve Claude" set to ${X}.`), B !== null && B.grove_enabled !== null && B.grove_enabled !== J.grove_enabled) n("tengu_grove_policy_toggled", {
                    state: J.grove_enabled,
                    location: "settings"
                })
            }
            if (B.grove_enabled !== null) return ibA.createElement(hY9, {
                settings: B,
                domainExcluded: G?.domain_excluded,
                onDone: Y
            });
            return ibA.createElement(gH1, {
                showIfAlreadyViewed: !0,
                onDone: Z,
                location: "settings"
            })
        },
        userFacingName() {
            return "privacy-settings"
        }
    }, mY9 = DG7
});

