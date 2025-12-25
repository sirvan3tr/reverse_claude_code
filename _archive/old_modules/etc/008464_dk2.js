function dk2({
    permissionResult: A
}) {
    let Q = A.decisionReason,
        B = "suggestions" in A ? A.suggestions : void 0,
        G = 10;
    return G4.default.createElement(T, {
        flexDirection: "column"
    }, G4.default.createElement(T, {
        flexDirection: "row"
    }, G4.default.createElement(T, {
        justifyContent: "flex-end",
        minWidth: 10
    }, G4.default.createElement(C, {
        dimColor: !0
    }, "Behavior ")), G4.default.createElement(C, null, A.behavior)), A.behavior !== "allow" && G4.default.createElement(T, {
        flexDirection: "row"
    }, G4.default.createElement(T, {
        justifyContent: "flex-end",
        minWidth: 10
    }, G4.default.createElement(C, {
        dimColor: !0
    }, "Message ")), G4.default.createElement(C, null, A.message)), G4.default.createElement(T, {
        flexDirection: "row"
    }, G4.default.createElement(T, {
        justifyContent: "flex-end",
        minWidth: 10
    }, G4.default.createElement(C, {
        dimColor: !0
    }, "Reason ")), Q === void 0 ? G4.default.createElement(C, null, "undefined") : G4.default.createElement(sm5, {
        decisionReason: Q
    })), G4.default.createElement(Ad5, {
        suggestions: B,
        width: 10
    }))
}
