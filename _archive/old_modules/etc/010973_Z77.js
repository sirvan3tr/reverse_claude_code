function Z77({
    onDone: A
}) {
    let [Q, B] = hbA.useState("ios"), [G, Z] = hbA.useState({
        ios: "",
        android: ""
    }), {
        url: Y
    } = hL0[Q], J = G[Q];
    hbA.useEffect(() => {
        async function I() {
            let [W, K] = await Promise.all([SH1(hL0.ios.url, {
                type: "utf8",
                errorCorrectionLevel: "L"
            }), SH1(hL0.android.url, {
                type: "utf8",
                errorCorrectionLevel: "L"
            })]);
            Z({
                ios: W,
                android: K
            })
        }
        I().catch(() => {})
    }, []), x1((I, W) => {
        if (W.escape || I === "q" || W.ctrl && I === "c") {
            A();
            return
        }
        if (W.tab || W.leftArrow || W.rightArrow) B((K) => K === "ios" ? "android" : "ios")
    });
    let X = J.split(`
`).filter((I) => I.length > 0);
    return uW.createElement(T, {
        flexDirection: "column",
        paddingX: 2
    }, X.map((I, W) => uW.createElement(C, {
        key: W
    }, I)), uW.createElement(T, {
        flexDirection: "row",
        gap: 2,
        marginBottom: 1
    }, uW.createElement(C, null, uW.createElement(C, {
        bold: Q === "ios",
        underline: Q === "ios"
    }, "iOS"), uW.createElement(C, {
        dimColor: !0
    }, " / "), uW.createElement(C, {
        bold: Q === "android",
        underline: Q === "android"
    }, "Android")), uW.createElement(C, {
        dimColor: !0
    }, "(tab to switch, esc to close)")), uW.createElement(C, {
        dimColor: !0
    }, Y))
}
