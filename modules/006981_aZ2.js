function aZ2(A, {
    verbose: Q
}) {
    if (!Q && typeof A === "string" && Q9(A, "tool_use_error")) return tPA.default.createElement(k0, null, tPA.default.createElement(C, {
        color: "error"
    }, "Error searching files"));
    return tPA.default.createElement(o3, {
        result: A,
        verbose: Q
    })
}

