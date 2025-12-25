function OsQ() {
    let A = yqA();
    if (!A) return !1;
    let Q = gB("projectSettings"),
        B = gB("localSettings");
    return Q?.apiKeyHelper === A || B?.apiKeyHelper === A
}

