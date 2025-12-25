function $D9({
    onDone: A
}) {
    let [Q, B] = cW.default.useState(!1);
    cW.default.useEffect(() => {
        n("tengu_claude_in_chrome_onboarding_shown", {}), v4A().then(B), d0((Z) => {
            return {
                ...Z,
                hasCompletedClaudeInChromeOnboarding: !0
            }
        })
    }, []);
    let G = xQ();
    return x1((Z, Y) => {
        if (Y.return || Y.escape) A()
    }), cW.default.createElement(cW.default.Fragment, null, cW.default.createElement(T, {
        flexDirection: "column",
        padding: 1,
        gap: 1,
        borderStyle: "round",
        borderColor: "chromeYellow",
        borderDimColor: !0
    }, cW.default.createElement(C, {
        bold: !0,
        color: "chromeYellow"
    }, "Claude in Chrome (Beta)"), cW.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, cW.default.createElement(C, null, "Claude in Chrome works with the Chrome extension to let you control your browser directly from Claude Code. You can navigate websites, fill forms, capture screenshots, record GIFs, and debug with console logs and network requests.", cW.default.createElement(IW, null), cW.default.createElement(IW, null), "Requires the Chrome extension. Get started at:", " ", cW.default.createElement(X9, {
        url: QK7
    })), cW.default.createElement(C, {
        dimColor: !0
    }, "Site-level permissions are inherited from the Chrome extension. Manage permissions in the Chrome extension settings to control which sites Claude can browse, click, and type on", Q && cW.default.createElement(cW.default.Fragment, null, " ", "(", cW.default.createElement(X9, {
        url: BK7
    }), ")"), "."), cW.default.createElement(C, {
        dimColor: !0
    }, "For more info, use", " ", cW.default.createElement(C, {
        bold: !0,
        color: "chromeYellow"
    }, "/chrome")))), cW.default.createElement(T, {
        marginLeft: 3,
        marginBottom: 2
    }, G.pending ? cW.default.createElement(C, {
        dimColor: !0
    }, "Press ", G.keyName, " again to exit") : cW.default.createElement(l4A, null)))
}
