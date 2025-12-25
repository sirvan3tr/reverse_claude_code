function C5({
    children: A,
    initialState: Q,
    onChangeAppState: B
}) {
    if (jD.useContext(dW9)) throw Error("AppStateProvider can not be nested within another AppStateProvider");
    let [Z, Y] = jD.useState({
        currentState: Q ?? gs(),
        previousState: null
    }), J = jD.useCallback((I) => {
        Y((W) => {
            let {
                currentState: K
            } = W, V = I(K);
            if (CJ7(V, K)) return W;
            let H = {
                currentState: V,
                previousState: K
            };
            return B?.({
                newState: H.currentState,
                oldState: H.previousState
            }), H
        })
    }, [B]), X = jD.useMemo(() => {
        let I = [Z.currentState, J];
        return I.__IS_INITIALIZED__ = !0, I
    }, [Z.currentState, J]);
    return jD.useEffect(() => {
        let {
            toolPermissionContext: I
        } = Z.currentState;
        if (I.isBypassPermissionsModeAvailable && HbA()) k("Disabling bypass permissions mode on mount (remote settings loaded before mount)"), J((W) => ({
            ...W,
            toolPermissionContext: nkA(W.toolPermissionContext)
        }))
    }, []), iYA(jD.useCallback((I, W) => {
        k(`Settings changed from ${I}, updating AppState`);
        let K = MA1();
        J((V) => {
            let H = mW9(V.toolPermissionContext, K);
            if (H.isBypassPermissionsModeAvailable && HbA()) H = nkA(H);
            return {
                ...V,
                settings: W,
                toolPermissionContext: H
            }
        })
    }, [J])), jD.default.createElement(dW9.Provider, {
        value: !0
    }, jD.default.createElement(EM0.Provider, {
        value: X
    }, A))
}

