function _P2(A, {
    verbose: Q
}) {
    if (!Q && typeof A === "string" && Q9(A, "tool_use_error")) return VJ.createElement(k0, null, VJ.createElement(C, {
        color: "error"
    }, "Error editing notebook"));
    return VJ.createElement(o3, {
        result: A,
        verbose: Q
    })
}

