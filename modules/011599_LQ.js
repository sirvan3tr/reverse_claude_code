function LQ() {
    let A = jD.useContext(EM0);
    if (!A.__IS_INITIALIZED__) throw ReferenceError("useAppState cannot be called outside of an <AppStateProvider />");
    return A
}

