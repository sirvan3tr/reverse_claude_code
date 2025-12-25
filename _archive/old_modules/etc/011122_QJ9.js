function QJ9({
    selectedMatcher: A,
    selectedEvent: Q,
    onDelete: B,
    onCancel: G
}) {
    return p$.createElement(I6, {
        title: "Delete matcher?",
        onCancel: G,
        borderDimColor: !1
    }, p$.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, p$.createElement(T, {
        flexDirection: "column",
        marginX: 2
    }, p$.createElement(C, {
        bold: !0
    }, A), p$.createElement(C, {
        dimColor: !0
    }, "Event: ", Q)), p$.createElement(C, null, "This matcher has no hooks configured. Delete it?"), p$.createElement(x0, {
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
