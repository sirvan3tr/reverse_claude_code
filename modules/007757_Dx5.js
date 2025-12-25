function Dx5(A, Q) {
    let B = !0,
        G = 1000,
        Z = async () => {
            if (!B) return;
            try {
                let J = (await Q.getAppState()).tasks?.[A];
                if (!J || J.status !== "running") return;
                let X = await Fj2(J.sessionId),
                    I = X.log.find((H) => H.type === "result"),
                    W = I ? I.subtype === "success" ? "completed" : "failed" : X.log.length > 0 ? "running" : "starting",
                    K = X.log.slice(J.log.length),
                    V = null;
                if (K.length > 0) {
                    let H = J.deltaSummarySinceLastFlushToAttachment;
                    V = await Hx5(K, H);
                    let D = K.map((F) => {
                        if (F.type === "assistant") return F.message.content.filter((E) => E.type === "text").map((E) => ("text" in E) ? E.text : "").join(`
`);
                        return JSON.stringify(F)
                    }).join(`
`);
                    if (D) ku(A, D + `
`)
                }
                if (UW(A, Q.setAppState, (H) => ({
                        ...H,
                        status: W === "starting" ? "running" : W,
                        log: X.log,
                        todoList: Vx5(X.log),
                        deltaSummarySinceLastFlushToAttachment: V,
                        endTime: I ? Date.now() : void 0
                    })), I) {
                    let H = I.subtype === "success" ? "completed" : "failed";
                    Kx5(A, J.title, H, Q.setAppState);
                    return
                }
            } catch (Y) {
                t(Y instanceof Error ? Y : Error(String(Y)))
            }
            if (B) setTimeout(Z, G)
        };
    return Z(), () => {
        B = !1
    }
}

