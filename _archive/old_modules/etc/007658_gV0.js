function gV0(A, Q = !1) {
    let [B, G] = L9A.useState(0), [Z, Y] = L9A.useState(0), J = L9A.useRef(A);
    L9A.useEffect(() => {
        if (A > J.current) G(0), Y(0), J.current = A
    }, [A]), s7(() => {
        if (A > 0 && A === J.current && !Q) G((W) => W + 100);
        else if (A === 0 || Q) G(0)
    }, 100);
    let X = B > 3000 && !Q,
        I = X ? Math.min((B - 3000) / 2000, 1) : 0;
    return s7(() => {
        Y((W) => {
            let K = I,
                V = K - W;
            if (Math.abs(V) < 0.01) return K;
            return W + V * 0.1
        })
    }, 50), {
        isStalled: X,
        stalledIntensity: Z
    }
}
