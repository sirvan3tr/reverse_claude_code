function il2({
    maxBufferSize: A,
    debounceMs: Q
}) {
    let [B, G] = vb.useState([]), [Z, Y] = vb.useState(-1), J = vb.useRef(0), X = vb.useRef(null), I = vb.useCallback((H, D, F = {}) => {
        let E = Date.now();
        if (X.current) clearTimeout(X.current), X.current = null;
        if (E - J.current < Q) {
            X.current = setTimeout(() => {
                I(H, D, F)
            }, Q);
            return
        }
        J.current = E, G((z) => {
            let $ = Z >= 0 ? z.slice(0, Z + 1) : z,
                L = $[$.length - 1];
            if (L && L.text === H) return $;
            let N = [...$, {
                text: H,
                cursorOffset: D,
                pastedContents: F,
                timestamp: E
            }];
            if (N.length > A) return N.slice(-A);
            return N
        }), Y((z) => {
            let $ = z >= 0 ? z + 1 : B.length;
            return Math.min($, A - 1)
        })
    }, [Q, A, Z, B.length]), W = vb.useCallback(() => {
        if (Z < 0 || B.length === 0) return;
        let H = Math.max(0, Z - 1),
            D = B[H];
        if (D) return Y(H), D;
        return
    }, [B, Z]), K = vb.useCallback(() => {
        if (G([]), Y(-1), J.current = 0, X.current) clearTimeout(X.current), X.current = null
    }, [J, X]), V = Z > 0 && B.length > 1;
    return {
        pushToBuffer: I,
        undo: W,
        canUndo: V,
        clearBuffer: K
    }
}
