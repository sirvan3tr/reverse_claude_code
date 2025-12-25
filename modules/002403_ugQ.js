var ugQ = U((LAG, ggQ) => {
    var {
        kFree: qY8,
        kConnected: NY8,
        kPending: LY8,
        kQueued: OY8,
        kRunning: MY8,
        kSize: RY8
    } = bJ(), nAA = Symbol("pool");
    class hgQ {
        constructor(A) {
            this[nAA] = A
        }
        get connected() {
            return this[nAA][NY8]
        }
        get free() {
            return this[nAA][qY8]
        }
        get pending() {
            return this[nAA][LY8]
        }
        get queued() {
            return this[nAA][OY8]
        }
        get running() {
            return this[nAA][MY8]
        }
        get size() {
            return this[nAA][RY8]
        }
    }
    ggQ.exports = hgQ
});
