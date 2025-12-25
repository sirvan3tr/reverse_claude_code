function $P2(A, Q) {
    let {
        verbose: B
    } = Q;
    if (!B && typeof A === "string" && Q9(A, "tool_use_error")) {
        if (Q9(A, "tool_use_error")?.includes("File has not been read yet")) return KJ.createElement(k0, null, KJ.createElement(C, {
            dimColor: !0
        }, "File must be read first"));
        return KJ.createElement(k0, null, KJ.createElement(C, {
            color: "error"
        }, "Error editing file"))
    }
    return KJ.createElement(o3, {
        result: A,
        verbose: B
    })
}
