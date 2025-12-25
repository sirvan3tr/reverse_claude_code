function MsQ() {
    let A = xm1();
    if (!A) return !1;
    let Q = gB("projectSettings"),
        B = gB("localSettings");
    return Q?.awsAuthRefresh === A || B?.awsAuthRefresh === A
}

