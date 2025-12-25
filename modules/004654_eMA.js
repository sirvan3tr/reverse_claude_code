function eMA(A, Q, B, G) {
    if (G) {
        let {
            oid: Z,
            sub: Y,
            tid: J,
            name: X,
            tfp: I,
            acr: W,
            preferred_username: K,
            upn: V,
            login_hint: H
        } = G, D = J || I || W || "";
        return {
            tenantId: D,
            localAccountId: Z || Y || "",
            name: X,
            username: K || V || "",
            loginHint: H,
            isHomeTenant: kvB(D, A)
        }
    } else return {
        tenantId: B,
        localAccountId: Q,
        username: "",
        isHomeTenant: kvB(B, A)
    }
}

