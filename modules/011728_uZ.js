function uZ(A) {
    let Q = ds(lD(), RL);
    if (Q.bypassPermissionsModeAccepted) return !0;
    let B = RM0();
    if (Q.projects?.[B]?.hasTrustDialogAccepted) return !0;
    let Z = pzA(t1());
    if (A) return Q.projects?.[Z]?.hasTrustDialogAccepted === !0;
    while (!0) {
        if (Q.projects?.[Z]?.hasTrustDialogAccepted) return !0;
        let J = pzA(HK9(Z, ".."));
        if (J === Z) break;
        Z = J
    }
    return !1
}

