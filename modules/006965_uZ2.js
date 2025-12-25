function uZ2(A, {
    verbose: Q
}) {
    if (!Q && typeof A === "string" && Q9(A, "tool_use_error")) return hK.default.createElement(k0, null, hK.default.createElement(C, {
        color: "error"
    }, "Error searching files"));
    return hK.default.createElement(o3, {
        result: A,
        verbose: Q
    })
}

