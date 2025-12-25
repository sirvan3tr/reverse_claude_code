function kK7({
    onComplete: A,
    onCancel: Q,
    onError: B,
    isEmbedded: G = !1,
    source: Z
}) {
    let {
        resumeSession: Y,
        isResuming: J,
        error: X,
        selectedSession: I
    } = VF9(Z);
    YE.useEffect(() => {
        n("tengu_teleport_started", {
            source: Z
        })
    }, [Z]);
    let W = async (V) => {
        let H = await Y(V);
        if (H) A(H);
        else if (X) {
            if (B) B(X.message, X.formattedMessage)
        }
    }, K = () => {
        n("tengu_teleport_cancelled", {}), Q()
    };
    if (J && I) return YE.default.createElement(T, {
        flexDirection: "column",
        padding: 1
    }, YE.default.createElement(T, {
        flexDirection: "row"
    }, YE.default.createElement(b9, null), YE.default.createElement(C, {
        bold: !0
    }, "Resuming session…")), YE.default.createElement(C, {
        dimColor: !0
    }, 'Loading "', I.title, '"…'));
    if (X && !B) return YE.default.createElement(T, {
        flexDirection: "column",
        padding: 1
    }, YE.default.createElement(C, {
        bold: !0,
        color: "error"
    }, "Failed to resume session"), YE.default.createElement(C, {
        dimColor: !0
    }, X.message), YE.default.createElement(T, {
        marginTop: 1
    }, YE.default.createElement(C, {
        dimColor: !0
    }, "Press ", YE.default.createElement(C, {
        bold: !0
    }, "Esc"), " to cancel")));
    return YE.default.createElement(WF9, {
        onSelect: W,
        onCancel: K,
        isEmbedded: G
    })
}
