function Ad5({
    suggestions: A,
    width: Q
}) {
    if (!A || A.length === 0) return G4.default.createElement(T, {
        flexDirection: "row"
    }, G4.default.createElement(T, {
        justifyContent: "flex-end",
        minWidth: Q
    }, G4.default.createElement(C, {
        dimColor: !0
    }, "Suggestions ")), G4.default.createElement(C, null, "None"));
    let B = nYA(A),
        G = tm5(A),
        Z = em5(A);
    if (B.length === 0 && G.length === 0 && !Z) return G4.default.createElement(T, {
        flexDirection: "row"
    }, G4.default.createElement(T, {
        justifyContent: "flex-end",
        minWidth: Q
    }, G4.default.createElement(C, {
        dimColor: !0
    }, "Suggestion ")), G4.default.createElement(C, null, "None"));
    return G4.default.createElement(T, {
        flexDirection: "column"
    }, G4.default.createElement(T, {
        flexDirection: "row"
    }, G4.default.createElement(T, {
        justifyContent: "flex-end",
        minWidth: Q
    }, G4.default.createElement(C, {
        dimColor: !0
    }, "Suggestions ")), G4.default.createElement(C, null, " ")), B.length > 0 && G4.default.createElement(T, {
        flexDirection: "row"
    }, G4.default.createElement(T, {
        justifyContent: "flex-end",
        minWidth: Q
    }, G4.default.createElement(C, {
        dimColor: !0
    }, " Rules ")), G4.default.createElement(T, {
        flexDirection: "column"
    }, B.map((Y, J) => G4.default.createElement(C, {
        key: J
    }, G1.bullet, " ", s5(Y))))), G.length > 0 && G4.default.createElement(T, {
        flexDirection: "row"
    }, G4.default.createElement(T, {
        justifyContent: "flex-end",
        minWidth: Q
    }, G4.default.createElement(C, {
        dimColor: !0
    }, " Directories ")), G4.default.createElement(T, {
        flexDirection: "column"
    }, G.map((Y, J) => G4.default.createElement(C, {
        key: J
    }, G1.bullet, " ", Y)))), Z && G4.default.createElement(T, {
        flexDirection: "row"
    }, G4.default.createElement(T, {
        justifyContent: "flex-end",
        minWidth: Q
    }, G4.default.createElement(C, {
        dimColor: !0
    }, " Mode ")), G4.default.createElement(C, null, fg(Z))))
}

