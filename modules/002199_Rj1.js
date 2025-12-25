var Rj1 = U((ICQ) => {
    var dr4 = XCQ();

    function pr4(A) {
        return A.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
    }

    function cr4(A) {
        return A.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#x0D;").replace(/\n/g, "&#x0A;").replace(/\u0085/g, "&#x85;").replace(/\u2028/, "&#x2028;")
    }
    class Mj1 {
        value;
        constructor(A) {
            this.value = A
        }
        toString() {
            return cr4("" + this.value)
        }
    }
    class n$A {
        name;
        children;
        attributes = {};
        static of (A, Q, B) {
            let G = new n$A(A);
            if (Q !== void 0) G.addChildNode(new Mj1(Q));
            if (B !== void 0) G.withName(B);
            return G
        }
        constructor(A, Q = []) {
            this.name = A, this.children = Q
        }
        withName(A) {
            return this.name = A, this
        }
        addAttribute(A, Q) {
            return this.attributes[A] = Q, this
        }
        addChildNode(A) {
            return this.children.push(A), this
        }
        removeAttribute(A) {
            return delete this.attributes[A], this
        }
        n(A) {
            return this.name = A, this
        }
        c(A) {
            return this.children.push(A), this
        }
        a(A, Q) {
            if (Q != null) this.attributes[A] = Q;
            return this
        }
        cc(A, Q, B = Q) {
            if (A[Q] != null) {
                let G = n$A.of(Q, A[Q]).withName(B);
                this.c(G)
            }
        }
        l(A, Q, B, G) {
            if (A[Q] != null) G().map((Y) => {
                Y.withName(B), this.c(Y)
            })
        }
        lc(A, Q, B, G) {
            if (A[Q] != null) {
                let Z = G(),
                    Y = new n$A(B);
                Z.map((J) => {
                    Y.c(J)
                }), this.c(Y)
            }
        }
        toString() {
            let A = Boolean(this.children.length),
                Q = `<${this.name}`,
                B = this.attributes;
            for (let G of Object.keys(B)) {
                let Z = B[G];
                if (Z != null) Q += ` ${G}="${pr4(""+Z)}"`
            }
            return Q += !A ? "/>" : `>${this.children.map((G)=>G.toString()).join("")}</${this.name}>`
        }
    }
    Object.defineProperty(ICQ, "parseXML", {
        enumerable: !0,
        get: function() {
            return dr4.parseXML
        }
    });
    ICQ.XmlNode = n$A;
    ICQ.XmlText = Mj1
});
