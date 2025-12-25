function BA9() {
    let {
        addNotification: A
    } = l8();
    $_.useEffect(() => {
        let Q = i07();
        if (!XV1(Q)) return;
        if (!zB()) {
            A({
                key: "chrome-requires-subscription",
                jsx: $_.createElement(C, {
                    color: "error"
                }, "Claude in Chrome requires a claude.ai subscription"),
                priority: "immediate",
                timeoutMs: 5000
            });
            return
        }
        v4A().then((B) => {
            if (!B) A({
                key: "chrome-extension-not-detected",
                jsx: $_.createElement($_.Fragment, null, $_.createElement(C, {
                    color: "warning"
                }, "Chrome extension not detected · https://claude.ai/chrome to install")),
                priority: "immediate",
                timeoutMs: 3000
            });
            else if (Q === void 0) A({
                key: "claude-in-chrome-default-enabled",
                text: "Claude in Chrome enabled · /chrome for info",
                priority: "low",
                timeoutMs: 3000
            })
        }).catch((B) => {
            t(B)
        })
    }, [A])
}
