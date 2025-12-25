var nbQ = U((oe7, ibQ) => {
    var {
        wellknownHeaderNames: cbQ,
        headerNameLowerCasedRecord: s88
    } = _aA();
    class wGA {
        value = null;
        left = null;
        middle = null;
        right = null;
        code;
        constructor(A, Q, B) {
            if (B === void 0 || B >= A.length) throw TypeError("Unreachable");
            if ((this.code = A.charCodeAt(B)) > 127) throw TypeError("key must be ascii string");
            if (A.length !== ++B) this.middle = new wGA(A, Q, B);
            else this.value = Q
        }
        add(A, Q) {
            let B = A.length;
            if (B === 0) throw TypeError("Unreachable");
            let G = 0,
                Z = this;
            while (!0) {
                let Y = A.charCodeAt(G);
                if (Y > 127) throw TypeError("key must be ascii string");
                if (Z.code === Y)
                    if (B === ++G) {
                        Z.value = Q;
                        break
                    } else if (Z.middle !== null) Z = Z.middle;
                else {
                    Z.middle = new wGA(A, Q, G);
                    break
                } else if (Z.code < Y)
                    if (Z.left !== null) Z = Z.left;
                    else {
                        Z.left = new wGA(A, Q, G);
                        break
                    }
                else if (Z.right !== null) Z = Z.right;
                else {
                    Z.right = new wGA(A, Q, G);
                    break
                }
            }
        }
        search(A) {
            let Q = A.length,
                B = 0,
                G = this;
            while (G !== null && B < Q) {
                let Z = A[B];
                if (Z <= 90 && Z >= 65) Z |= 32;
                while (G !== null) {
                    if (Z === G.code) {
                        if (Q === ++B) return G;
                        G = G.middle;
                        break
                    }
                    G = G.code < Z ? G.left : G.right
                }
            }
            return null
        }
    }
    class nb1 {
        node = null;
        insert(A, Q) {
            if (this.node === null) this.node = new wGA(A, Q, 0);
            else this.node.add(A, Q)
        }
        lookup(A) {
            return this.node?.search(A)?.value ?? null
        }
    }
    var lbQ = new nb1;
    for (let A = 0; A < cbQ.length; ++A) {
        let Q = s88[cbQ[A]];
        lbQ.insert(Q, Q)
    }
    ibQ.exports = {
        TernarySearchTree: nb1,
        tree: lbQ
    }
});
