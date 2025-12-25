var Wf1 = U((QAG, MfQ) => {
    var _GA = 0,
        Bf1 = 1000,
        Gf1 = (Bf1 >> 1) - 1,
        oh, Zf1 = Symbol("kFastTimer"),
        rh = [],
        Yf1 = -2,
        Jf1 = -1,
        LfQ = 0,
        NfQ = 1;

    function Xf1() {
        _GA += Gf1;
        let A = 0,
            Q = rh.length;
        while (A < Q) {
            let B = rh[A];
            if (B._state === LfQ) B._idleStart = _GA - Gf1, B._state = NfQ;
            else if (B._state === NfQ && _GA >= B._idleStart + B._idleTimeout) B._state = Jf1, B._idleStart = -1, B._onTimeout(B._timerArg);
            if (B._state === Jf1) {
                if (B._state = Yf1, --Q !== 0) rh[A] = rh[Q]
            } else ++A
        }
        if (rh.length = Q, rh.length !== 0) OfQ()
    }

    function OfQ() {
        if (oh) oh.refresh();
        else if (clearTimeout(oh), oh = setTimeout(Xf1, Gf1), oh.unref) oh.unref()
    }
    class If1 {
        [Zf1] = !0;
        _state = Yf1;
        _idleTimeout = -1;
        _idleStart = -1;
        _onTimeout;
        _timerArg;
        constructor(A, Q, B) {
            this._onTimeout = A, this._idleTimeout = Q, this._timerArg = B, this.refresh()
        }
        refresh() {
            if (this._state === Yf1) rh.push(this);
            if (!oh || rh.length === 1) OfQ();
            this._state = LfQ
        }
        clear() {
            this._state = Jf1, this._idleStart = -1
        }
    }
    MfQ.exports = {
        setTimeout(A, Q, B) {
            return Q <= Bf1 ? setTimeout(A, Q, B) : new If1(A, Q, B)
        },
        clearTimeout(A) {
            if (A[Zf1]) A.clear();
            else clearTimeout(A)
        },
        setFastTimeout(A, Q, B) {
            return new If1(A, Q, B)
        },
        clearFastTimeout(A) {
            A.clear()
        },
        now() {
            return _GA
        },
        tick(A = 0) {
            _GA += A - Bf1 + 1, Xf1(), Xf1()
        },
        reset() {
            _GA = 0, rh.length = 0, clearTimeout(oh), oh = null
        },
        kFastTimer: Zf1
    }
});
