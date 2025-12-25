var Ln = U((Nn) => {
    var ST = Nn && Nn.__classPrivateFieldGet || function(A, Q, B, G) {
            if (B === "a" && !G) throw TypeError("Private accessor was defined without a getter");
            if (typeof Q === "function" ? A !== Q || !G : !Q.has(A)) throw TypeError("Cannot read private member from an object whose class did not declare it");
            return B === "m" ? G : B === "a" ? G.call(A) : G ? G.value : Q.get(A)
        },
        oJA, Qu, Qs1, Bs1;
    Object.defineProperty(Nn, "__esModule", {
        value: !0
    });
    Nn.LRUCache = void 0;
    Nn.snakeToCamel = mjB;
    Nn.originalOrCamelOptions = MF3;

    function mjB(A) {
        return A.replace(/([_][^_])/g, (Q) => Q.slice(1).toUpperCase())
    }

    function MF3(A) {
        function Q(B) {
            var G;
            let Z = A || {};
            return (G = Z[B]) !== null && G !== void 0 ? G : Z[mjB(B)]
        }
        return {
            get: Q
        }
    }
    class djB {
        constructor(A) {
            oJA.add(this), Qu.set(this, new Map), this.capacity = A.capacity, this.maxAge = A.maxAge
        }
        set(A, Q) {
            ST(this, oJA, "m", Qs1).call(this, A, Q), ST(this, oJA, "m", Bs1).call(this)
        }
        get(A) {
            let Q = ST(this, Qu, "f").get(A);
            if (!Q) return;
            return ST(this, oJA, "m", Qs1).call(this, A, Q.value), ST(this, oJA, "m", Bs1).call(this), Q.value
        }
    }
    Nn.LRUCache = djB;
    Qu = new WeakMap, oJA = new WeakSet, Qs1 = function(Q, B) {
        ST(this, Qu, "f").delete(Q), ST(this, Qu, "f").set(Q, {
            value: B,
            lastAccessed: Date.now()
        })
    }, Bs1 = function() {
        let Q = this.maxAge ? Date.now() - this.maxAge : 0,
            B = ST(this, Qu, "f").entries().next();
        while (!B.done && (ST(this, Qu, "f").size > this.capacity || B.value[1].lastAccessed < Q)) ST(this, Qu, "f").delete(B.value[0]), B = ST(this, Qu, "f").entries().next()
    }
});
