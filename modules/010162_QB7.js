function QB7(A, Q, B, G) {
    let Z = G || ud(A),
        {
            scope: Y
        } = Z,
        J = Hk(Y),
        I = {
            ...gB(J)?.enabledPlugins
        };
    if (Object.keys(I).forEach((K) => {
            if (K === A || K === B.name || K.startsWith(`${B.name}@`)) I[K] = Q
        }), !(A in I)) I[A] = Q;
    let {
        error: W
    } = nB(J, {
        enabledPlugins: I
    });
    if (W) throw W;
    sZ()
}
