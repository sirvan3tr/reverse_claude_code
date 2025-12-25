var obB = U((hfG, abB) => {
    var RN3 = kv().Buffer,
        cbB = z10(),
        _N3 = w10(),
        jN3 = LA("stream"),
        lbB = q10(),
        N10 = LA("util");

    function ibB(A, Q) {
        return RN3.from(A, Q).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    }

    function TN3(A, Q, B) {
        B = B || "utf8";
        var G = ibB(lbB(A), "binary"),
            Z = ibB(lbB(Q), B);
        return N10.format("%s.%s", G, Z)
    }

    function nbB(A) {
        var {
            header: Q,
            payload: B
        } = A, G = A.secret || A.privateKey, Z = A.encoding, Y = _N3(Q.alg), J = TN3(Q, B, Z), X = Y.sign(J, G);
        return N10.format("%s.%s", J, X)
    }

    function U21(A) {
        var Q = A.secret || A.privateKey || A.key,
            B = new cbB(Q);
        this.readable = !0, this.header = A.header, this.encoding = A.encoding, this.secret = this.privateKey = this.key = B, this.payload = new cbB(A.payload), this.secret.once("close", function() {
            if (!this.payload.writable && this.readable) this.sign()
        }.bind(this)), this.payload.once("close", function() {
            if (!this.secret.writable && this.readable) this.sign()
        }.bind(this))
    }
    N10.inherits(U21, jN3);
    U21.prototype.sign = function() {
        try {
            var Q = nbB({
                header: this.header,
                payload: this.payload.buffer,
                secret: this.secret.buffer,
                encoding: this.encoding
            });
            return this.emit("done", Q), this.emit("data", Q), this.emit("end"), this.readable = !1, Q
        } catch (B) {
            this.readable = !1, this.emit("error", B), this.emit("close")
        }
    };
    U21.sign = nbB;
    abB.exports = U21
});
