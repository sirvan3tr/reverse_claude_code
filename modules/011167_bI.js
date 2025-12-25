function bI({
    title: A,
    titleColor: Q = "text",
    borderColor: B = "suggestion",
    children: G,
    subtitle: Z,
    footerText: Y
}) {
    let {
        currentStepIndex: J,
        totalSteps: X,
        title: I,
        showStepCounter: W
    } = qJ();
    return ad.default.createElement(ad.default.Fragment, null, ad.default.createElement(T, {
        borderStyle: "round",
        borderColor: B,
        flexDirection: "column"
    }, ad.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1
    }, ad.default.createElement(C, {
        bold: !0,
        color: Q
    }, A || I || "Wizard", W !== !1 && ` (${J+1}/${X})`), Z && ad.default.createElement(C, {
        dimColor: !0
    }, Z)), ad.default.createElement(T, {
        paddingX: 1,
        flexDirection: "column"
    }, G)), ad.default.createElement(UO0, {
        instructions: Y
    }))
}
