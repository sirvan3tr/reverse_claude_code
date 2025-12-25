class rw1 {
    constructor(A) {
        if (typeof A !== "function") throw TypeError("executor must be a function.");
        let Q;
        this.promise = new Promise(function(Z) {
            Q = Z
        });
        let B = this;
        this.promise.then((G) => {
            if (!B._listeners) return;
            let Z = B._listeners.length;
            while (Z-- > 0) B._listeners[Z](G);
            B._listeners = null
        }), this.promise.then = (G) => {
            let Z, Y = new Promise((J) => {
                B.subscribe(J), Z = J
            }).then(G);
            return Y.cancel = function() {
                B.unsubscribe(Z)
            }, Y
        }, A(function(Z, Y, J) {
            if (B.reason) return;
            B.reason = new lq(Z, Y, J), Q(B.reason)
        })
    }
    throwIfRequested() {
        if (this.reason) throw this.reason
    }
    subscribe(A) {
        if (this.reason) {
            A(this.reason);
            return
        }
        if (this._listeners) this._listeners.push(A);
        else this._listeners = [A]
    }
    unsubscribe(A) {
        if (!this._listeners) return;
        let Q = this._listeners.indexOf(A);
        if (Q !== -1) this._listeners.splice(Q, 1)
    }
    toAbortSignal() {
        let A = new AbortController,
            Q = (B) => {
                A.abort(B)
            };
        return this.subscribe(Q), A.signal.unsubscribe = () => this.unsubscribe(Q), A.signal
    }
    static source() {
        let A;
        return {
            token: new rw1(function(G) {
                A = G
            }),
            cancel: A
        }
    }
}
