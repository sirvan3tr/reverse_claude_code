function sY9({
    selectedEvent: A,
    newMatcher: Q,
    onChangeNewMatcher: B,
    eventDescription: G,
    matcherMetadata: Z,
    onCancel: Y
}) {
    let [J, X] = wJ.useState(Q.length);
    return wJ.createElement(I6, {
        title: `Add new matcher for ${A}`,
        subtitle: G,
        onCancel: Y,
        borderDimColor: !1
    }, wJ.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, wJ.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, wJ.createElement(C, null, "Possible matcher values for field ", Z.fieldToMatch, ":"), wJ.createElement(C, {
        dimColor: !0
    }, Z.values.join(", "))), wJ.createElement(T, {
        flexDirection: "column"
    }, wJ.createElement(C, null, "Tool matcher:"), wJ.createElement(T, {
        borderStyle: "round",
        borderDimColor: !0,
        paddingLeft: 1,
        paddingRight: 1
    }, wJ.createElement(C6, {
        value: Q,
        onChange: B,
        columns: 78,
        showCursor: !0,
        cursorOffset: J,
        onChangeCursorOffset: X
    }))), wJ.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, wJ.createElement(C, {
        dimColor: !0
    }, "Example Matchers:", `
`, "• Write (single tool)", `
`, "• Write|Edit (multiple tools)", `
`, "• Web.* (regex pattern)"))))
}
