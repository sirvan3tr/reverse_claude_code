function DJ9(A) {
    let Q = [];
    if (gB("policySettings")?.allowManagedHooksOnly !== !0) {
        let J = ["userSettings", "projectSettings", "localSettings"];
        for (let X of J) {
            let I = gB(X);
            if (!I?.hooks) continue;
            for (let [W, K] of Object.entries(I.hooks))
                for (let V of K)
                    for (let H of V.hooks) Q.push({
                        event: W,
                        config: H,
                        matcher: V.matcher,
                        source: X
                    })
        }
    }
    let Z = h0(),
        Y = PI1(A, Z);
    for (let [J, X] of Y.entries())
        for (let I of X)
            for (let W of I.hooks) Q.push({
                event: J,
                config: W,
                matcher: I.matcher,
                source: "sessionHook"
            });
    return Q
}
