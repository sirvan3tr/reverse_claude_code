function Z83(A) {
    let Q = typeof A === "function" ? A : A.fetch,
        B = vCB.get(Q);
    if (B) return B;
    let G = (async () => {
        try {
            let Z = "Response" in Q ? Q.Response : (await Q("data:,")).constructor,
                Y = new FormData;
            if (Y.toString() === await new Z(Y).text()) return !1;
            return !0
        } catch {
            return !0
        }
    })();
    return vCB.set(Q, G), G
}
