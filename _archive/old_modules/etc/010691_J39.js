function J39({
    currentVersion: A,
    onChoice: Q
}) {
    function B(Z) {
        Q(Z)
    }

    function G() {
        Q("cancel")
    }
    return wbA.default.createElement(I6, {
        title: "Switch to Stable Channel",
        onCancel: G,
        color: "permission",
        hideBorder: !0,
        hideInputGuide: !0
    }, wbA.default.createElement(C, null, "The stable channel may have an older version than you're currently running (", A, ")."), wbA.default.createElement(C, {
        dimColor: !0
    }, "How would you like to handle this?"), wbA.default.createElement(x0, {
        options: [{
            label: "Allow downgrade to stable version",
            value: "downgrade"
        }, {
            label: "Stay on current version until stable catches up",
            value: "stay"
        }],
        onChange: B,
        onCancel: G
    }))
}
