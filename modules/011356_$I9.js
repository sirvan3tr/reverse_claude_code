function $I9({
    content: A,
    defaultFilename: Q,
    onDone: B
}) {
    let [, G] = JG.useState(null), [Z, Y] = JG.useState(Q), [J, X] = JG.useState(Q.length), [I, W] = JG.useState(!1), K = xQ();
    return x1((F, E) => {
        if (E.escape)
            if (I) W(!1), G(null);
            else B({
                success: !1,
                message: "Export cancelled"
            })
    }), JG.default.createElement(T, {
        width: "100%",
        flexDirection: "column"
    }, JG.default.createElement(T, {
        borderStyle: "round",
        borderColor: "permission",
        flexDirection: "column",
        padding: 1,
        width: "100%"
    }, JG.default.createElement(T, null, JG.default.createElement(C, {
        color: "permission",
        bold: !0
    }, "Export Conversation")), !I ? JG.default.createElement(JG.default.Fragment, null, JG.default.createElement(T, {
        marginTop: 1
    }, JG.default.createElement(C, {
        dimColor: !0
    }, "Select export method:")), JG.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, JG.default.createElement(x0, {
        options: [{
            label: "Copy to clipboard",
            value: "clipboard",
            description: "Copy the conversation to your system clipboard"
        }, {
            label: "Save to file",
            value: "file",
            description: "Save the conversation to a file in the current directory"
        }],
        onChange: async (F) => {
            if (F === "clipboard")
                if (await _s(A)) B({
                    success: !0,
                    message: "Conversation copied to clipboard"
                });
                else B({
                    success: !1,
                    message: yH1()
                });
            else if (F === "file") G("file"), W(!0)
        },
        onCancel: () => B({
            success: !1,
            message: "Export cancelled"
        })
    }))) : JG.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, JG.default.createElement(C, null, "Enter filename:"), JG.default.createElement(T, {
        flexDirection: "row",
        gap: 1,
        marginTop: 1
    }, JG.default.createElement(C, null, ">"), JG.default.createElement(C6, {
        value: Z,
        onChange: Y,
        onSubmit: () => {
            let F = Z.endsWith(".txt") ? Z : Z.replace(/\.[^.]+$/, "") + ".txt",
                E = VZ7(t1(), F);
            try {
                jA().writeFileSync(E, A, {
                    encoding: "utf-8",
                    flush: !0
                }), B({
                    success: !0,
                    message: `Conversation exported to: ${F}`
                })
            } catch (z) {
                B({
                    success: !1,
                    message: `Failed to export conversation: ${z instanceof Error?z.message:"Unknown error"}`
                })
            }
        },
        focus: !0,
        showCursor: !0,
        columns: process.stdout.columns || 80,
        cursorOffset: J,
        onChangeCursorOffset: X
    })))), JG.default.createElement(T, {
        marginLeft: 2
    }, I ? JG.default.createElement(C, {
        dimColor: !0
    }, JG.default.createElement(uB, null, JG.default.createElement(M0, {
        shortcut: "Enter",
        action: "save"
    }), JG.default.createElement(M0, {
        shortcut: "Esc",
        action: "go back"
    }))) : JG.default.createElement(JG.default.Fragment, null, K.pending ? JG.default.createElement(C, {
        dimColor: !0
    }, "Press ", K.keyName, " again to exit") : JG.default.createElement(C, {
        dimColor: !0
    }, JG.default.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })))))
}
