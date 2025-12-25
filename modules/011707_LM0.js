async function LM0() {
    try {
        let A = await vJ7();
        if (!A) return {
            hasPermissions: !1,
            npmPrefix: null
        };
        let Q = !1;
        try {
            PJ7(A, jJ7.W_OK), Q = !0
        } catch {
            Q = !1
        }
        if (Q) return {
            hasPermissions: !0,
            npmPrefix: A
        };
        return t(new ED1("Insufficient permissions for global npm install.")), {
            hasPermissions: !1,
            npmPrefix: A
        }
    } catch (A) {
        return t(A), {
            hasPermissions: !1,
            npmPrefix: null
        }
    }
}
