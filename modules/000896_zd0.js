class zd0 {
    emitted = {
        afterExit: !1,
        exit: !1
    };
    listeners = {
        afterExit: [],
        exit: []
    };
    count = 0;
    id = Math.random();
    constructor() {
        if (z$1[E$1]) return z$1[E$1];
        Fp9(z$1, E$1, {
            value: this,
            writable: !1,
            enumerable: !1,
            configurable: !1
        })
    }
    on(A, Q) {
        this.listeners[A].push(Q)
    }
    removeListener(A, Q) {
        let B = this.listeners[A],
            G = B.indexOf(Q);
        if (G === -1) return;
        if (G === 0 && B.length === 1) B.length = 0;
        else B.splice(G, 1)
    }
    emit(A, Q, B) {
        if (this.emitted[A]) return !1;
        this.emitted[A] = !0;
        let G = !1;
        for (let Z of this.listeners[A]) G = Z(Q, B) === !0 || G;
        if (A === "exit") G = this.emit("afterExit", Q, B) || G;
        return G
    }
}
