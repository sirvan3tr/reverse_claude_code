function xZ2(A, {
    verbose: Q
}) {
    if (!Q && typeof A === "string" && Q9(A, "tool_use_error")) return X6.createElement(k0, null, X6.createElement(C, {
        color: "error"
    }, "Error writing file"));
    return X6.createElement(o3, {
        result: A,
        verbose: Q
    })
}

