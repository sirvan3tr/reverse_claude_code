function lhA(A) {
    if (!r0.registeredHooks) r0.registeredHooks = {};
    for (let [Q, B] of Object.entries(A)) {
        let G = Q;
        if (!r0.registeredHooks[G]) r0.registeredHooks[G] = [];
        r0.registeredHooks[G].push(...B)
    }
}

