function uB7({
    content: A,
    verbose: Q = !1,
    theme: B
}) {
    let G = typeof A === "string" ? JSON.parse(A) : A;
    if (!G.task) return o8.default.createElement(k0, null, o8.default.createElement(C, {
        dimColor: !0
    }, "No task output available"));
    let {
        task: Z
    } = G;
    if (Z.task_type === "local_bash") {
        let Y = {
            stdout: Z.output,
            stderr: "",
            isImage: !1,
            dangerouslyDisableSandbox: !0,
            returnCodeInterpretation: Z.error
        };
        return o8.default.createElement(w4A, {
            content: Y,
            verbose: Q
        })
    }
    if (Z.task_type === "local_agent") {
        let Y = Z.result ? Z.result.split(`
`).length : 0;
        if (G.retrieval_status === "success") {
            if (Q) return o8.default.createElement(T, {
                flexDirection: "column"
            }, o8.default.createElement(C, null, Z.description, " (", Y, " lines)"), o8.default.createElement(T, {
                flexDirection: "column",
                paddingLeft: 2,
                marginTop: 1
            }, Z.prompt && o8.default.createElement(IbA, {
                prompt: Z.prompt,
                theme: B,
                dim: !0
            }), Z.result && o8.default.createElement(T, {
                marginTop: 1
            }, o8.default.createElement(Uq0, {
                content: [{
                    type: "text",
                    text: Z.result
                }],
                theme: B
            })), Z.error && o8.default.createElement(T, {
                flexDirection: "column",
                marginTop: 1
            }, o8.default.createElement(C, {
                color: "error",
                bold: !0
            }, "Error:"), o8.default.createElement(T, {
                paddingLeft: 2
            }, o8.default.createElement(C, {
                color: "error"
            }, Z.error)))));
            return o8.default.createElement(k0, null, o8.default.createElement(C, {
                dimColor: !0
            }, "Read output (ctrl+o to expand)"))
        }
        if (G.retrieval_status === "timeout" || Z.status === "running") return o8.default.createElement(k0, null, o8.default.createElement(C, {
            dimColor: !0
        }, "Task is still running…"));
        if (G.retrieval_status === "not_ready") return o8.default.createElement(k0, null, o8.default.createElement(C, {
            dimColor: !0
        }, "Task is still running…"));
        return o8.default.createElement(k0, null, o8.default.createElement(C, {
            dimColor: !0
        }, "Task not ready"))
    }
    if (Z.task_type === "remote_agent") return o8.default.createElement(T, {
        flexDirection: "column"
    }, o8.default.createElement(C, null, "  ", Z.description, " [", Z.status, "]"), Z.output && Q && o8.default.createElement(T, {
        paddingLeft: 4,
        marginTop: 1
    }, o8.default.createElement(C, null, Z.output)), !Q && Z.output && o8.default.createElement(C, {
        dimColor: !0
    }, "     ", "(ctrl+o to expand)"));
    return o8.default.createElement(T, {
        flexDirection: "column"
    }, o8.default.createElement(C, null, "  ", Z.description, " [", Z.status, "]"), Z.output && o8.default.createElement(T, {
        paddingLeft: 4
    }, o8.default.createElement(C, null, Z.output.slice(0, 500))))
}
