function o3({
    result: A,
    verbose: Q
}) {
    let B;
    if (typeof A !== "string") B = "Tool execution failed";
    else {
        let Z = Q9(A, "tool_use_error") ?? A,
            J = X91(Z).trim();
        if (!Q && J.includes("InputValidationError: ")) B = "Invalid tool parameters";
        else if (J.startsWith("Error: ")) B = J;
        else B = `Error: ${J}`
    }
    let G = B.split(`
`).length - a00;
    return UF.createElement(k0, null, UF.createElement(T, {
        flexDirection: "column"
    }, UF.createElement(C, {
        color: "error"
    }, J91(Q ? B : B.split(`
`).slice(0, a00).join(`
`))), !Q && B.split(`
`).length > a00 && UF.createElement(T, null, UF.createElement(C, {
        dimColor: !0
    }, "… +", G, " ", G === 1 ? "line" : "lines", " ("), UF.createElement(C, {
        dimColor: !0,
        bold: !0
    }, "ctrl+o"), UF.createElement(C, null, " "), UF.createElement(C, {
        dimColor: !0
    }, "to see all)"))))
}
