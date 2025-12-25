function VdB(A, {
    verbose: Q
}) {
    if (!Q && typeof A === "string" && Q9(A, "tool_use_error")) return j5.createElement(k0, null, j5.createElement(C, {
        color: "error"
    }, "Error reading file"));
    return j5.createElement(o3, {
        result: A,
        verbose: Q
    })
}

