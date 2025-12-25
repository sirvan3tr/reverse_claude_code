var ctA = O(() => {
    _i = class _i extends Dt8 {
        emit(A, ...Q) {
            if (A === "error") return super.emit(A, ...Q);
            let B = this.rawListeners(A);
            if (B.length === 0) return !1;
            let G = Q[0] instanceof NYA ? Q[0] : null;
            for (let Z of B)
                if (Z.apply(this, Q), G?.didStopImmediatePropagation()) break;
            return !0
        }
    }
});
