function zO0({
    steps: A,
    initialData: Q = {},
    onComplete: B,
    onCancel: G,
    children: Z,
    title: Y,
    showStepCounter: J = !0
}) {
    let [X, I] = sK.useState(0), [W, K] = sK.useState(Q), [V, H] = sK.useState(!1), [D, F] = sK.useState([]);
    xQ(), sK.useEffect(() => {
        if (V) F([]), B(W)
    }, [V, W, B]);
    let E = sK.useCallback(() => {
            if (X < A.length - 1) {
                if (D.length > 0) F((j) => [...j, X]);
                I((j) => j + 1)
            } else H(!0)
        }, [X, A.length, D]),
        z = sK.useCallback(() => {
            if (D.length > 0) {
                let j = D[D.length - 1];
                if (j !== void 0) F((P) => P.slice(0, -1)), I(j)
            } else if (X > 0) I((j) => j - 1);
            else if (G) G()
        }, [X, D, G]),
        $ = sK.useCallback((j) => {
            if (j >= 0 && j < A.length) F((P) => [...P, X]), I(j)
        }, [X, A.length]),
        L = sK.useCallback(() => {
            if (F([]), G) G()
        }, [G]),
        N = sK.useCallback((j) => {
            K((P) => ({
                ...P,
                ...j
            }))
        }, []),
        M = sK.useMemo(() => ({
            currentStepIndex: X,
            totalSteps: A.length,
            wizardData: W,
            setWizardData: K,
            updateWizardData: N,
            goNext: E,
            goBack: z,
            goToStep: $,
            cancel: L,
            title: Y,
            showStepCounter: J
        }), [X, A.length, W, N, E, z, $, L, Y, J]),
        R = A[X];
    if (!R || V) return null;
    return sK.default.createElement(EO0.Provider, {
        value: M
    }, Z || sK.default.createElement(R, null))
}
