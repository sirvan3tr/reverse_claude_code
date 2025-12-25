function Yu2(A, Q, B, G, Z) {
    let Y = A.sessionHooks[Q];
    if (!Y) return;
    let J = Y.hooks[B];
    if (!J) return;
    for (let X of J)
        if (X.matcher === G || G === "") {
            let I = X.hooks.find((W) => TvA(W.hook, Z));
            if (I) return I
        } return
}

