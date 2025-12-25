function zD9({
    onAccept: A
}) {
    SD.default.useEffect(() => {
        n("tengu_bypass_permissions_mode_dialog_shown", {})
    }, []);

    function Q(G) {
        switch (G) {
            case "accept": {
                n("tengu_bypass_permissions_mode_dialog_accept", {}), d0((Z) => {
                    if (Z.bypassPermissionsModeAccepted === !0) return Z;
                    return {
                        ...Z,
                        bypassPermissionsModeAccepted: !0
                    }
                }), A();
                break
            }
            case "decline": {
                c6(1);
                break
            }
        }
    }
    let B = xQ();
    return x1((G, Z) => {
        if (Z.escape) {
            c6(0);
            return
        }
    }), SD.default.createElement(SD.default.Fragment, null, SD.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1,
        borderStyle: "round",
        borderColor: "error"
    }, SD.default.createElement(C, {
        bold: !0,
        color: "error"
    }, "WARNING: Claude Code running in Bypass Permissions mode"), SD.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, SD.default.createElement(C, null, "In Bypass Permissions mode, Claude Code will not ask for your approval before running potentially dangerous commands.", SD.default.createElement(IW, null), "This mode should only be used in a sandboxed container/VM that has restricted internet access and can easily be restored if damaged."), SD.default.createElement(C, null, "By proceeding, you accept all responsibility for actions taken while running in Bypass Permissions mode."), SD.default.createElement(X9, {
        url: "https://code.claude.com/docs/en/security"
    })), SD.default.createElement(x0, {
        options: [{
            label: "No, exit",
            value: "decline"
        }, {
            label: "Yes, I accept",
            value: "accept"
        }],
        onChange: (G) => Q(G),
        onCancel: () => Q("decline")
    })), SD.default.createElement(T, {
        marginLeft: 3
    }, SD.default.createElement(C, {
        dimColor: !0
    }, B.pending ? SD.default.createElement(SD.default.Fragment, null, "Press ", B.keyName, " again to exit") : SD.default.createElement(SD.default.Fragment, null, "Enter to confirm · Esc to cancel"))))
}
