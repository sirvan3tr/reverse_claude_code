var IY9 = O(() => {
    WH1();
    QO0 = l(JA(), 1), b77 = {
        type: "local-jsx",
        name: "status",
        description: "Show Claude Code status including version, model, account, API connectivity, and tool statuses",
        isEnabled: () => !0,
        isHidden: !1,
        async call(A, Q) {
            return QO0.createElement(tDA, {
                onClose: A,
                context: Q,
                defaultTab: "Status"
            })
        },
        userFacingName() {
            return "status"
        }
    }, XY9 = b77
});
