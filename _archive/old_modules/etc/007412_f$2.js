var f$2 = U((k$2) => {
    Object.defineProperty(k$2, "__esModule", {
        value: !0
    });
    k$2.SubchannelPool = void 0;
    k$2.getSubchannelPool = PL5;
    var LL5 = fF2(),
        OL5 = W$2(),
        ML5 = lw(),
        RL5 = L$(),
        _L5 = v$2(),
        jL5 = 1e4;
    class mZ1 {
        constructor() {
            this.pool = Object.create(null), this.cleanupTimer = null
        }
        unrefUnusedSubchannels() {
            let A = !0;
            for (let Q in this.pool) {
                let G = this.pool[Q].filter((Z) => !Z.subchannel.unrefIfOneRef());
                if (G.length > 0) A = !1;
                this.pool[Q] = G
            }
            if (A && this.cleanupTimer !== null) clearInterval(this.cleanupTimer), this.cleanupTimer = null
        }
        ensureCleanupTask() {
            var A, Q;
            if (this.cleanupTimer === null) this.cleanupTimer = setInterval(() => {
                this.unrefUnusedSubchannels()
            }, jL5), (Q = (A = this.cleanupTimer).unref) === null || Q === void 0 || Q.call(A)
        }
        getOrCreateSubchannel(A, Q, B, G) {
            this.ensureCleanupTask();
            let Z = (0, RL5.uriToString)(A);
            if (Z in this.pool) {
                let J = this.pool[Z];
                for (let X of J)
                    if ((0, ML5.subchannelAddressEqual)(Q, X.subchannelAddress) && (0, LL5.channelOptionsEqual)(B, X.channelArguments) && G._equals(X.channelCredentials)) return X.subchannel
            }
            let Y = new OL5.Subchannel(A, Q, B, G, new _L5.Http2SubchannelConnector(A));
            if (!(Z in this.pool)) this.pool[Z] = [];
            return this.pool[Z].push({
                subchannelAddress: Q,
                channelArguments: B,
                channelCredentials: G,
                subchannel: Y
            }), Y.ref(), Y
        }
    }
    k$2.SubchannelPool = mZ1;
    var TL5 = new mZ1;

    function PL5(A) {
        if (A) return TL5;
        else return new mZ1
    }
});
