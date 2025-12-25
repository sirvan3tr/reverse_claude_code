function G39() {
    let A = LV0();
    if (A && Object.keys(A).length > 0) return "remote";
    let Q = fK9(),
        {
            settings: B
        } = kM0(Q);
    if (B && Object.keys(B).length > 0) return "local";
    return null
}

