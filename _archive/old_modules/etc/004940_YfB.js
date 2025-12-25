var YfB = U((gfG, ZfB) => {
    var sbB = kv().Buffer,
        rbB = z10(),
        PN3 = w10(),
        SN3 = LA("stream"),
        tbB = q10(),
        xN3 = LA("util"),
        yN3 = /^[a-zA-Z0-9\-_]+?\.[a-zA-Z0-9\-_]+?\.([a-zA-Z0-9\-_]+)?$/;

    function vN3(A) {
        return Object.prototype.toString.call(A) === "[object Object]"
    }

    function kN3(A) {
        if (vN3(A)) return A;
        try {
            return JSON.parse(A)
        } catch (Q) {
            return
        }
    }

    function ebB(A) {
        var Q = A.split(".", 1)[0];
        return kN3(sbB.from(Q, "base64").toString("binary"))
    }

    function bN3(A) {
        return A.split(".", 2).join(".")
    }

    function AfB(A) {
        return A.split(".")[2]
    }

    function fN3(A, Q) {
        Q = Q || "utf8";
        var B = A.split(".")[1];
        return sbB.from(B, "base64").toString(Q)
    }

    function QfB(A) {
        return yN3.test(A) && !!ebB(A)
    }

    function BfB(A, Q, B) {
        if (!Q) {
            var G = Error("Missing algorithm parameter for jws.verify");
            throw G.code = "MISSING_ALGORITHM", G
        }
        A = tbB(A);
        var Z = AfB(A),
            Y = bN3(A),
            J = PN3(Q);
        return J.verify(Y, Z, B)
    }

    function GfB(A, Q) {
        if (Q = Q || {}, A = tbB(A), !QfB(A)) return null;
        var B = ebB(A);
        if (!B) return null;
        var G = fN3(A);
        if (B.typ === "JWT" || Q.json) G = JSON.parse(G, Q.encoding);
        return {
            header: B,
            payload: G,
            signature: AfB(A)
        }
    }

    function lXA(A) {
        A = A || {};
        var Q = A.secret || A.publicKey || A.key,
            B = new rbB(Q);
        this.readable = !0, this.algorithm = A.algorithm, this.encoding = A.encoding, this.secret = this.publicKey = this.key = B, this.signature = new rbB(A.signature), this.secret.once("close", function() {
            if (!this.signature.writable && this.readable) this.verify()
        }.bind(this)), this.signature.once("close", function() {
            if (!this.secret.writable && this.readable) this.verify()
        }.bind(this))
    }
    xN3.inherits(lXA, SN3);
    lXA.prototype.verify = function() {
        try {
            var Q = BfB(this.signature.buffer, this.algorithm, this.key.buffer),
                B = GfB(this.signature.buffer, this.encoding);
            return this.emit("done", Q, B), this.emit("data", Q), this.emit("end"), this.readable = !1, Q
        } catch (G) {
            this.readable = !1, this.emit("error", G), this.emit("close")
        }
    };
    lXA.decode = GfB;
    lXA.isValid = QfB;
    lXA.verify = BfB;
    ZfB.exports = lXA
});
