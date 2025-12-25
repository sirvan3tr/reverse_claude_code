var LI9 = O(() => {
    UI9();
    hO0();
    K2();
    HQ();
    KZ();
    qI9 = l(JA(), 1);
    CZ7 = {
        type: "local-jsx",
        name: "export",
        description: "Export the current conversation to a file or clipboard",
        isEnabled: () => !0,
        isHidden: !1,
        argumentHint: "[filename]",
        async call(A, Q, B) {
            v9("export");
            let G = await zZ7(Q);
            if (B.trim()) {
                let X = B.trim(),
                    I = X.endsWith(".txt") ? X : X.replace(/\.[^.]+$/, "") + ".txt",
                    W = HZ7(t1(), I);
                try {
                    return jA().writeFileSync(W, G, {
                        encoding: "utf-8",
                        flush: !0
                    }), A(`Conversation exported to: ${I}`), null
                } catch (K) {
                    return A(`Failed to export conversation: ${K instanceof Error?K.message:"Unknown error"}`), null
                }
            }
            let Z = FZ7(Q.messages),
                Y = DZ7(new Date),
                J;
            if (Z) {
                let X = EZ7(Z);
                J = X ? `${Y.substring(0,10)}-${X}.txt` : `conversation-${Y}.txt`
            } else J = `conversation-${Y}.txt`;
            return qI9.default.createElement($I9, {
                content: G,
                defaultFilename: J,
                onDone: (X) => {
                    A(X.message)
                }
            })
        },
        userFacingName() {
            return "export"
        }
    }, NI9 = CZ7
});
