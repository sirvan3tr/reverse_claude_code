function Ue2(A, Q) {
    let B = mkA.useRef(!1),
        G = mkA.useRef(null);
    mkA.useEffect(() => {
        let Z = jw(A);
        if (G.current !== Z) B.current = !1, G.current = Z || null, Q({
            lineCount: 0,
            lineStart: void 0,
            text: void 0,
            filePath: void 0
        });
        if (B.current || !Z) return;
        let Y = (J) => {
            if (J.selection?.start && J.selection?.end) {
                let {
                    start: X,
                    end: I
                } = J.selection, W = I.line - X.line + 1;
                if (I.character === 0) W--;
                let K = {
                    lineCount: W,
                    lineStart: X.line,
                    text: J.text,
                    filePath: J.filePath
                };
                Q(K)
            }
        };
        Z.client.setNotificationHandler(V07, (J) => {
            if (G.current !== Z) return;
            try {
                let X = J.params;
                if (X.selection && X.selection.start && X.selection.end) Y(X);
                else if (X.text !== void 0) Y({
                    selection: null,
                    text: X.text,
                    filePath: X.filePath
                })
            } catch (X) {
                t(X)
            }
        }), B.current = !0
    }, [A, Q])
}
