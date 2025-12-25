var HV2 = U((SEZ, VV2) => {
    VV2.exports = ySA;
    var EX0 = dk();
    (ySA.prototype = Object.create(EX0.EventEmitter.prototype)).constructor = ySA;

    function ySA(A, Q, B) {
        if (typeof A !== "function") throw TypeError("rpcImpl must be a function");
        EX0.EventEmitter.call(this), this.rpcImpl = A, this.requestDelimited = Boolean(Q), this.responseDelimited = Boolean(B)
    }
    ySA.prototype.rpcCall = function A(Q, B, G, Z, Y) {
        if (!Z) throw TypeError("request must be specified");
        var J = this;
        if (!Y) return EX0.asPromise(A, J, Q, B, G, Z);
        if (!J.rpcImpl) {
            setTimeout(function() {
                Y(Error("already ended"))
            }, 0);
            return
        }
        try {
            return J.rpcImpl(Q, B[J.requestDelimited ? "encodeDelimited" : "encode"](Z).finish(), function(I, W) {
                if (I) return J.emit("error", I, Q), Y(I);
                if (W === null) {
                    J.end(!0);
                    return
                }
                if (!(W instanceof G)) try {
                    W = G[J.responseDelimited ? "decodeDelimited" : "decode"](W)
                } catch (K) {
                    return J.emit("error", K, Q), Y(K)
                }
                return J.emit("data", W, Q), Y(null, W)
            })
        } catch (X) {
            J.emit("error", X, Q), setTimeout(function() {
                Y(X)
            }, 0);
            return
        }
    };
    ySA.prototype.end = function(Q) {
        if (this.rpcImpl) {
            if (!Q) this.rpcImpl(null, null, null);
            this.rpcImpl = null, this.emit("end").off()
        }
        return this
    }
});
