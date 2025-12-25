function cl2(A, Q) {
    let B = rW1.useRef(void 0);
    rW1.useEffect(() => {
        let G = jw(A);
        if (B.current !== G) B.current = G;
        if (G) G.client.setNotificationHandler(ns5, (Z) => {
            if (B.current !== G) return;
            try {
                let Y = Z.params,
                    J = Y.lineStart !== void 0 ? Y.lineStart + 1 : void 0,
                    X = Y.lineEnd !== void 0 ? Y.lineEnd + 1 : void 0;
                Q({
                    filePath: Y.filePath,
                    lineStart: J,
                    lineEnd: X
                })
            } catch (Y) {
                t(Y)
            }
        })
    }, [A, Q])
}
