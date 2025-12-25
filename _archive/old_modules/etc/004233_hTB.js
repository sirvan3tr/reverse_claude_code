var hTB = U((wLG, fTB) => {
    var PTB = kv().Buffer,
        TTB = Ks1(),
        zE3 = zs1(),
        CE3 = LA("stream"),
        STB = Cs1(),
        $E3 = LA("util"),
        UE3 = /^[a-zA-Z0-9\-_]+?\.[a-zA-Z0-9\-_]+?\.([a-zA-Z0-9\-_]+)?$/;

    function wE3(A) {
        return Object.prototype.toString.call(A) === "[object Object]"
    }

    function qE3(A) {
        if (wE3(A)) return A;
        try {
            return JSON.parse(A)
        } catch (Q) {
            return
        }
    }

    function xTB(A) {
        var Q = A.split(".", 1)[0];
        return qE3(PTB.from(Q, "base64").toString("binary"))
    }

    function NE3(A) {
        return A.split(".", 2).join(".")
    }

    function yTB(A) {
        return A.split(".")[2]
    }

    function LE3(A, Q) {
        Q = Q || "utf8";
        var B = A.split(".")[1];
        return PTB.from(B, "base64").toString(Q)
    }

    function vTB(A) {
        return UE3.test(A) && !!xTB(A)
    }

    function kTB(A, Q, B) {
        if (!Q) {
            var G = Error("Missing algorithm parameter for jws.verify");
            throw G.code = "MISSING_ALGORITHM", G
        }
        A = STB(A);
        var Z = yTB(A),
            Y = NE3(A),
            J = zE3(Q);
        return J.verify(Y, Z, B)
    }

    function bTB(A, Q) {
        if (Q = Q || {}, A = STB(A), !vTB(A)) return null;
        var B = xTB(A);
        if (!B) return null;
        var G = LE3(A);
        if (B.typ === "JWT" || Q.json) G = JSON.parse(G, Q.encoding);
        return {
            header: B,
            payload: G,
            signature: yTB(A)
        }
    }

    function tJA(A) {
        A = A || {};
        var Q = A.secret || A.publicKey || A.key,
            B = new TTB(Q);
        this.readable = !0, this.algorithm = A.algorithm, this.encoding = A.encoding, this.secret = this.publicKey = this.key = B, this.signature = new TTB(A.signature), this.secret.once("close", function() {
            if (!this.signature.writable && this.readable) this.verify()
        }.bind(this)), this.signature.once("close", function() {
            if (!this.secret.writable && this.readable) this.verify()
        }.bind(this))
    }
    $E3.inherits(tJA, CE3);
    tJA.prototype.verify = function() {
        try {
            var Q = kTB(this.signature.buffer, this.algorithm, this.key.buffer),
                B = bTB(this.signature.buffer, this.encoding);
            return this.emit("done", Q, B), this.emit("data", Q), this.emit("end"), this.readable = !1, Q
        } catch (G) {
            this.readable = !1, this.emit("error", G), this.emit("close")
        }
    };
    tJA.decode = bTB;
    tJA.isValid = vTB;
    tJA.verify = kTB;
    fTB.exports = tJA
});
