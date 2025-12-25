function YM2({
    settings: A,
    onAccept: Q,
    onReject: B
}) {
    let G = oVA(A),
        Z = ZM2(G),
        Y = xQ();
    x1((X, I) => {
        if (I.escape) {
            B();
            return
        }
    });

    function J(X) {
        if (X === "exit") {
            B();
            return
        }
        Q()
    }
    return mF.default.createElement(WJ, {
        color: "warning",
        titleColor: "warning",
        title: "Managed settings require approval"
    }, mF.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        paddingTop: 1
    }, mF.default.createElement(C, null, "Your organization has configured managed settings that could allow execution of arbitrary code or interception of your prompts and responses."), mF.default.createElement(T, {
        flexDirection: "column"
    }, mF.default.createElement(C, {
        dimColor: !0
    }, "Settings requiring approval:"), Z.map((X, I) => mF.default.createElement(T, {
        key: I,
        paddingLeft: 2
    }, mF.default.createElement(C, null, mF.default.createElement(C, {
        dimColor: !0
    }, "· "), mF.default.createElement(C, null, X))))), mF.default.createElement(C, null, "Only accept if you trust your organization's IT administration and expect these settings to be configured."), mF.default.createElement(x0, {
        options: [{
            label: "Yes, I trust these settings",
            value: "accept"
        }, {
            label: "No, exit Claude Code",
            value: "exit"
        }],
        onChange: (X) => J(X),
        onCancel: () => J("exit")
    }), mF.default.createElement(C, {
        dimColor: !0
    }, Y.pending ? mF.default.createElement(mF.default.Fragment, null, "Press ", Y.keyName, " again to exit") : mF.default.createElement(mF.default.Fragment, null, "Enter to confirm · Esc to exit"))))
}
