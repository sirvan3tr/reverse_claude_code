function T49(A, {
    verbose: Q
}) {
    if (!Q && typeof A === "string" && Q9(A, "tool_use_error")) return bW.default.createElement(k0, null, bW.default.createElement(C, {
        color: "error"
    }, "LSP operation failed"));
    return bW.default.createElement(o3, {
        result: A,
        verbose: Q
    })
}

