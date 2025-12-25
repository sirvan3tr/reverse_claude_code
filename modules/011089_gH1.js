function gH1({
    showIfAlreadyViewed: A,
    location: Q,
    onDone: B
}) {
    let [G, Z] = VB.useState(null), [Y, J] = VB.useState(null), X = xQ();
    if (VB.useEffect(() => {
            async function K() {
                let [V, H] = await Promise.all([oKA(), ko()]);
                J(H);
                let D = fY9(V, H, A);
                if (Z(D), !D) {
                    B("skip_rendering");
                    return
                }
                OJ0(), n("tengu_grove_policy_viewed", {
                    location: Q,
                    dismissable: H?.notice_is_grace_period
                })
            }
            K()
        }, [A, Q, B]), G === null) return null;
    if (!G) return null;
    async function I(K) {
        switch (K) {
            case "accept_opt_in": {
                await KG1(!0), n("tengu_grove_policy_submitted", {
                    state: !0,
                    dismissable: Y?.notice_is_grace_period
                });
                break
            }
            case "accept_opt_out": {
                await KG1(!1), n("tengu_grove_policy_submitted", {
                    state: !1,
                    dismissable: Y?.notice_is_grace_period
                });
                break
            }
            case "defer":
                n("tengu_grove_policy_dismissed", {
                    state: !0
                });
                break;
            case "escape":
                n("tengu_grove_policy_escaped", {});
                break
        }
        B(K)
    }
    let W = Y?.domain_excluded ? [{
        label: "Accept terms • Help improve Claude: OFF (for emails with your domain)",
        value: "accept_opt_out"
    }] : [{
        label: "Accept terms • Help improve Claude: ON",
        value: "accept_opt_in"
    }, {
        label: "Accept terms • Help improve Claude: OFF",
        value: "accept_opt_out"
    }];
    return VB.default.createElement(VB.default.Fragment, null, VB.default.createElement(T, {
        flexDirection: "column",
        width: 100,
        gap: 1,
        paddingTop: 1,
        paddingLeft: 1,
        paddingRight: 1,
        borderStyle: "round",
        borderColor: "professionalBlue"
    }, VB.default.createElement(T, {
        flexDirection: "row"
    }, VB.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        flexGrow: 1
    }, Y?.notice_is_grace_period ? VB.default.createElement(VG7, null) : VB.default.createElement(HG7, null)), VB.default.createElement(T, {
        flexShrink: 0
    }, VB.default.createElement(C, {
        color: "professionalBlue"
    }, KG7))), VB.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1,
        borderStyle: "round",
        borderColor: "professionalBlue"
    }, VB.default.createElement(T, {
        flexDirection: "column"
    }, VB.default.createElement(C, {
        bold: !0
    }, "Please select how you'd like to continue"), VB.default.createElement(C, null, "Your choice takes effect immediately upon confirmation.")), VB.default.createElement(x0, {
        options: [...W, ...Y?.notice_is_grace_period ? [{
            label: "Not now",
            value: "defer"
        }] : []],
        onChange: (K) => I(K),
        onCancel: () => {
            if (Y?.notice_is_grace_period) {
                I("defer");
                return
            }
            I("escape")
        }
    }))), VB.default.createElement(T, {
        marginLeft: 1
    }, VB.default.createElement(C, {
        dimColor: !0
    }, X.pending ? VB.default.createElement(VB.default.Fragment, null, "Press ", X.keyName, " again to exit") : VB.default.createElement(VB.default.Fragment, null, "Enter to confirm · Esc to cancel"))))
}

