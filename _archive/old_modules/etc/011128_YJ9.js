function YJ9({
    selectedHook: A,
    eventSupportsMatcher: Q,
    onDelete: B,
    onCancel: G
}) {
    return nV.createElement(I6, {
        title: "Delete hook?",
        onCancel: G,
        borderDimColor: !1
    }, nV.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, nV.createElement(T, {
        flexDirection: "column",
        marginX: 2
    }, nV.createElement(C, {
        bold: !0
    }, d$(A.config)), nV.createElement(C, {
        dimColor: !0
    }, "Event: ", A.event), Q && nV.createElement(C, {
        dimColor: !0
    }, "Matcher: ", A.matcher), nV.createElement(C, {
        dimColor: !0
    }, XJ9(A.source))), nV.createElement(C, null, "This will remove the hook configuration from your settings."), nV.createElement(x0, {
        onChange: (Z) => Z === "yes" ? B() : G(),
        onCancel: G,
        options: [{
            label: "Yes",
            value: "yes"
        }, {
            label: "No",
            value: "no"
        }]
    })))
}
