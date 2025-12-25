var jTB = U((ULG, _TB) => {
    var HE3 = kv().Buffer,
        LTB = Ks1(),
        DE3 = zs1(),
        FE3 = LA("stream"),
        OTB = Cs1(),
        $s1 = LA("util");

    function MTB(A, Q) {
        return HE3.from(A, Q).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    }

    function EE3(A, Q, B) {
        B = B || "utf8";
        var G = MTB(OTB(A), "binary"),
            Z = MTB(OTB(Q), B);
        return $s1.format("%s.%s", G, Z)
    }

    function RTB(A) {
        var {
            header: Q,
            payload: B
        } = A, G = A.secret || A.privateKey, Z = A.encoding, Y = DE3(Q.alg), J = EE3(Q, B, Z), X = Y.sign(J, G);
        return $s1.format("%s.%s", J, X)
    }

    function qQ1(A) {
        var Q = A.secret || A.privateKey || A.key,
            B = new LTB(Q);
        this.readable = !0, this.header = A.header, this.encoding = A.encoding, this.secret = this.privateKey = this.key = B, this.payload = new LTB(A.payload), this.secret.once("close", function() {
            if (!this.payload.writable && this.readable) this.sign()
        }.bind(this)), this.payload.once("close", function() {
            if (!this.secret.writable && this.readable) this.sign()
        }.bind(this))
    }
    $s1.inherits(qQ1, FE3);
    qQ1.prototype.sign = function() {
        try {
            var Q = RTB({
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
    qQ1.sign = RTB;
    _TB.exports = qQ1
});
