function Lg2(A) {
    try {
        let Q = new URL(A),
            B = Q.hostname,
            G = Q.pathname;
        for (let Z of RI1)
            if (Z.includes("/")) {
                let [Y, ...J] = Z.split("/"), X = "/" + J.join("/");
                if (B === Y && G.startsWith(X)) return !0
            } else if (B === Z) return !0;
        return !1
    } catch {
        return !1
    }
}

