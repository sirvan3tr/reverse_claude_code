function F91(A) {
    let Q = jA();
    try {
        let B = yM0(A),
            G = jD1(A, xM0(A));
        if (!Q.existsSync(B)) return;
        let J = Q.readdirSync(B).filter((X) => jD1(X.name, xM0(X.name)) === G && xFA(B, X.name) !== A)[0];
        if (J) return J.name;
        return
    } catch (B) {
        t(B);
        return
    }
}

