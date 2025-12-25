function zZA(A, Q = !1, B = !0) {
    if (!A) return;
    let G = new Date(A * 1000),
        Z = new Date,
        Y = G.getMinutes();
    if ((G.getTime() - Z.getTime()) / 3600000 > 24) {
        let W = {
            month: "short",
            day: "numeric",
            hour: B ? "numeric" : void 0,
            minute: !B || Y === 0 ? void 0 : "2-digit",
            hour12: B ? !0 : void 0
        };
        if (G.getFullYear() !== Z.getFullYear()) W.year = "numeric";
        return G.toLocaleString("en-US", W).replace(/ ([AP]M)/i, (V, H) => H.toLowerCase()) + (Q ? ` (${Intl.DateTimeFormat().resolvedOptions().timeZone})` : "")
    }
    let X = G.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: Y === 0 ? void 0 : "2-digit",
            hour12: !0
        }),
        I = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return X.replace(/ ([AP]M)/i, (W, K) => K.toLowerCase()) + (Q ? ` (${I})` : "")
}

