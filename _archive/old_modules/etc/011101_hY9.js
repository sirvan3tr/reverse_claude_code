function hY9({
    settings: A,
    domainExcluded: Q,
    onDone: B
}) {
    let G = xQ(),
        [Z, Y] = VB.useState(A.grove_enabled);
    VB.default.useEffect(() => {
        n("tengu_grove_privacy_settings_viewed", {})
    }, []), x1(async (X, I) => {
        if (I.escape) B();
        if (!Q && (I.tab || I.return || X === " ")) {
            let W = !Z;
            Y(W), await KG1(W)
        }
    });
    let J = VB.default.createElement(C, {
        color: "error"
    }, "false");
    if (Q) J = VB.default.createElement(C, {
        color: "error"
    }, "false (for emails with your domain)");
    else if (Z) J = VB.default.createElement(C, {
        color: "success"
    }, "true");
    return VB.default.createElement(VB.default.Fragment, null, VB.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1,
        borderStyle: "round",
        borderColor: "professionalBlue"
    }, VB.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, VB.default.createElement(C, {
        bold: !0,
        color: "professionalBlue"
    }, "Data Privacy"), VB.default.createElement(C, null, "Review and manage your privacy settings at", " ", VB.default.createElement(X9, {
        url: "https://claude.ai/settings/data-privacy-controls"
    })), VB.default.createElement(T, null, VB.default.createElement(T, {
        width: 44
    }, VB.default.createElement(C, {
        bold: !0
    }, "Help improve Claude")), VB.default.createElement(T, null, J)))), VB.default.createElement(T, {
        marginLeft: 1
    }, Q ? VB.default.createElement(C, {
        dimColor: !0
    }, G.pending ? VB.default.createElement(VB.default.Fragment, null, "Press ", G.keyName, " again to exit") : VB.default.createElement(VB.default.Fragment, null, "Esc to cancel")) : VB.default.createElement(C, {
        dimColor: !0
    }, G.pending ? VB.default.createElement(VB.default.Fragment, null, "Press ", G.keyName, " again to exit") : VB.default.createElement(VB.default.Fragment, null, "Enter/Tab/Space to toggle · Esc to cancel"))))
}
