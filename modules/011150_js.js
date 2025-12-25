function js({
    title: A,
    titleColor: Q = "text",
    borderColor: B = "suggestion",
    children: G,
    subtitle: Z
}) {
    return yS.createElement(T, {
        borderStyle: "round",
        borderColor: B,
        flexDirection: "column"
    }, yS.createElement(T, {
        flexDirection: "column",
        paddingX: 1
    }, yS.createElement(C, {
        bold: !0,
        color: Q
    }, A), Z && yS.createElement(C, {
        dimColor: !0
    }, Z)), yS.createElement(T, {
        paddingX: 1,
        flexDirection: "column"
    }, G))
}
