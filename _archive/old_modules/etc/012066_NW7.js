function NW7({
    settingsErrors: A,
    onContinue: Q,
    onExit: B
}) {
    function G(Z) {
        if (Z === "exit") B();
        else Q()
    }
    return $6A.default.createElement(I6, {
        title: "Settings Error",
        onCancel: B,
        color: "warning",
        borderDimColor: !1
    }, $6A.default.createElement(VH1, {
        errors: A
    }), $6A.default.createElement(C, {
        dimColor: !0
    }, "Files with errors are skipped entirely, not just the invalid settings."), $6A.default.createElement(x0, {
        options: [{
            label: "Exit and fix manually",
            value: "exit"
        }, {
            label: "Continue without these settings",
            value: "continue"
        }],
        onChange: G,
        onCancel: B
    }))
}
