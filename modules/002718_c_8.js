function c_8() {
    let A = xsQ();
    if (!A) return !1;
    let Q = gB("projectSettings"),
        B = gB("localSettings");
    return Q?.otelHeadersHelper === A || B?.otelHeadersHelper === A
}

