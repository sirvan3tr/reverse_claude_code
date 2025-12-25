function w4A({
    content: {
        stdout: A,
        stderr: Q,
        summary: B,
        isImage: G,
        returnCodeInterpretation: Z,
        backgroundTaskId: Y
    },
    verbose: J
}) {
    let [X] = A2(), {
        cleanedStderr: I
    } = MA7(Q), {
        cleanedStderr: W,
        cwdResetWarning: K
    } = RA7(I);
    if (G) return SW.default.createElement(k0, {
        height: 1
    }, SW.default.createElement(C, {
        dimColor: !0
    }, "[Image data detected and sent to Claude]"));
    if (B) {
        if (!J) return SW.default.createElement(T, {
            flexDirection: "column"
        }, SW.default.createElement(Yz, {
            content: jI1(B, X),
            verbose: !1
        }));
        return SW.default.createElement(T, {
            flexDirection: "column"
        }, SW.default.createElement(Yz, {
            content: B,
            verbose: J
        }), (A !== "" || W !== "" || K) && SW.default.createElement(T, {
            flexDirection: "column",
            marginTop: 1
        }, SW.default.createElement(C, {
            bold: !0
        }, "=== Original Output ==="), A !== "" ? SW.default.createElement(Yz, {
            content: A,
            verbose: J
        }) : null, W !== "" ? SW.default.createElement(Yz, {
            content: W,
            verbose: J,
            isError: !0
        }) : null, K ? SW.default.createElement(Yz, {
            content: K,
            verbose: J,
            isWarning: !0
        }) : null))
    }
    return SW.default.createElement(T, {
        flexDirection: "column"
    }, A !== "" ? SW.default.createElement(Yz, {
        content: A,
        verbose: J
    }) : null, W !== "" ? SW.default.createElement(Yz, {
        content: W,
        verbose: J,
        isError: !0
    }) : null, K ? SW.default.createElement(Yz, {
        content: K,
        verbose: J,
        isWarning: !0
    }) : null, A === "" && W === "" && !K ? SW.default.createElement(k0, {
        height: 1
    }, SW.default.createElement(C, {
        dimColor: !0
    }, Y ? SW.default.createElement(SW.default.Fragment, null, "Running in the background", " ", SW.default.createElement(M0, {
        shortcut: "↓",
        action: "manage",
        parens: !0
    })) : Z || "(No content)")) : null)
}
