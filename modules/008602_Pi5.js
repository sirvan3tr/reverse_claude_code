function Pi5(A, Q, B, G, Z, Y) {
    A((J) => {
        let X = J.sessionHooks[Q] || {
                hooks: {}
            },
            I = X.hooks[B] || [],
            W = I.findIndex((H) => H.matcher === G),
            K;
        if (W >= 0) {
            K = [...I];
            let H = K[W];
            K[W] = {
                matcher: H.matcher,
                hooks: [...H.hooks, {
                    hook: Z,
                    onHookSuccess: Y
                }]
            }
        } else K = [...I, {
            matcher: G,
            hooks: [{
                hook: Z,
                onHookSuccess: Y
            }]
        }];
        let V = {
            ...X.hooks,
            [B]: K
        };
        return {
            ...J,
            sessionHooks: {
                ...J.sessionHooks,
                [Q]: {
                    hooks: V
                }
            }
        }
    }), k(`Added session hook for event ${B} in session ${Q}`)
}

