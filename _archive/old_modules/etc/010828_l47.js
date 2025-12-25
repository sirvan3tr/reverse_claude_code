function l47({
    availableIDEs: A,
    unavailableIDEs: Q,
    selectedIDE: B,
    onClose: G,
    onSelect: Z
}) {
    let Y = xQ(),
        [J, X] = R4.useState(B?.port?.toString() ?? "None"),
        [I, W] = R4.useState(!1),
        [K, V] = R4.useState(!1),
        H = R4.useCallback((E) => {
            if (E !== "None" && z59()) W(!0);
            else if (E === "None" && $59()) V(!0);
            else Z(A.find((z) => z.port === parseInt(E)))
        }, [A, Z]),
        D = A.reduce((E, z) => {
            return E[z.name] = (E[z.name] || 0) + 1, E
        }, {}),
        F = A.map((E) => {
            let $ = (D[E.name] || 0) > 1 && E.workspaceFolders.length > 0;
            return {
                label: E.name,
                value: E.port.toString(),
                description: $ ? w59(E.workspaceFolders) : void 0
            }
        }).concat([{
            label: "None",
            value: "None",
            description: void 0
        }]);
    if (x1((E, z) => {
            if (z.escape) G()
        }), I) return R4.default.createElement(E59, {
        onComplete: () => H(J)
    });
    if (K) return R4.default.createElement(C59, {
        onComplete: () => {
            Z(void 0)
        }
    });
    return R4.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, R4.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: "ide",
        paddingX: 2,
        paddingY: 1,
        width: "100%"
    }, R4.default.createElement(T, {
        flexDirection: "column"
    }, R4.default.createElement(C, {
        color: "ide",
        bold: !0
    }, "Select IDE"), R4.default.createElement(C, {
        dimColor: !0
    }, "Connect to an IDE for integrated development features."), A.length === 0 && R4.default.createElement(T, {
        marginTop: 1
    }, R4.default.createElement(C, {
        dimColor: !0
    }, NTA() ? `No available IDEs detected. Please install the plugin and restart your IDE:
https://docs.claude.com/s/claude-code-jetbrains` : "No available IDEs detected. Make sure your IDE has the Claude Code extension or plugin installed and is running."))), A.length !== 0 && R4.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        marginTop: 1
    }, R4.default.createElement(x0, {
        defaultValue: J,
        defaultFocusValue: J,
        options: F,
        onFocus: (E) => X(E),
        onChange: (E) => {
            X(E), H(E)
        },
        onCancel: () => G()
    })), A.length !== 0 && !yK() && R4.default.createElement(T, {
        marginTop: 1
    }, R4.default.createElement(C, {
        dimColor: !0
    }, "※ Tip: You can enable auto-connect to IDE in /config or with the --ide flag")), Q.length > 0 && R4.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, R4.default.createElement(C, {
        dimColor: !0
    }, "Found ", Q.length, " other running IDE(s). However, their workspace/project directories do not match the current cwd."), R4.default.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, Q.map((E, z) => R4.default.createElement(T, {
        key: z,
        paddingLeft: 3
    }, R4.default.createElement(C, {
        dimColor: !0
    }, "• ", E.name, ": ", w59(E.workspaceFolders))))))), R4.default.createElement(T, {
        paddingX: 1
    }, R4.default.createElement(C, {
        dimColor: !0
    }, Y.pending ? R4.default.createElement(R4.default.Fragment, null, "Press ", Y.keyName, " again to exit") : R4.default.createElement(R4.default.Fragment, null, A.length !== 0 && "Enter to confirm · ", "Esc to cancel"))))
}
