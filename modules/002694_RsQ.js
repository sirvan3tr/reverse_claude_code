function RsQ() {
    let A = ym1();
    if (!A) return !1;
    let Q = gB("projectSettings"),
        B = gB("localSettings");
    return Q?.awsCredentialExport === A || B?.awsCredentialExport === A
}

