var OKB = U((vIG, LKB) => {
    var Fe8 = "Expected a function",
        qKB = NaN,
        Ee8 = "[object Symbol]",
        ze8 = /^\s+|\s+$/g,
        Ce8 = /^[-+]0x[0-9a-f]+$/i,
        $e8 = /^0b[01]+$/i,
        Ue8 = /^0o[0-7]+$/i,
        we8 = parseInt,
        qe8 = typeof global == "object" && global && global.Object === Object && global,
        Ne8 = typeof self == "object" && self && self.Object === Object && self,
        Le8 = qe8 || Ne8 || Function("return this")(),
        Oe8 = Object.prototype,
        Me8 = Oe8.toString,
        Re8 = Math.max,
        _e8 = Math.min,
        gl1 = function() {
            return Le8.Date.now()
        };

    function je8(A, Q, B) {
        var G, Z, Y, J, X, I, W = 0,
            K = !1,
            V = !1,
            H = !0;
        if (typeof A != "function") throw TypeError(Fe8);
        if (Q = NKB(Q) || 0, ul1(B)) K = !!B.leading, V = "maxWait" in B, Y = V ? Re8(NKB(B.maxWait) || 0, Q) : Y, H = "trailing" in B ? !!B.trailing : H;

        function D(j) {
            var P = G,
                b = Z;
            return G = Z = void 0, W = j, J = A.apply(b, P), J
        }

        function F(j) {
            return W = j, X = setTimeout($, Q), K ? D(j) : J
        }

        function E(j) {
            var P = j - I,
                b = j - W,
                S = Q - P;
            return V ? _e8(S, Y - b) : S
        }

        function z(j) {
            var P = j - I,
                b = j - W;
            return I === void 0 || P >= Q || P < 0 || V && b >= Y
        }

        function $() {
            var j = gl1();
            if (z(j)) return L(j);
            X = setTimeout($, E(j))
        }

        function L(j) {
            if (X = void 0, H && G) return D(j);
            return G = Z = void 0, J
        }

        function N() {
            if (X !== void 0) clearTimeout(X);
            W = 0, G = I = Z = X = void 0
        }

        function M() {
            return X === void 0 ? J : L(gl1())
        }

        function R() {
            var j = gl1(),
                P = z(j);
            if (G = arguments, Z = this, I = j, P) {
                if (X === void 0) return F(I);
                if (V) return X = setTimeout($, Q), D(I)
            }
            if (X === void 0) X = setTimeout($, Q);
            return J
        }
        return R.cancel = N, R.flush = M, R
    }

    function ul1(A) {
        var Q = typeof A;
        return !!A && (Q == "object" || Q == "function")
    }

    function Te8(A) {
        return !!A && typeof A == "object"
    }

    function Pe8(A) {
        return typeof A == "symbol" || Te8(A) && Me8.call(A) == Ee8
    }

    function NKB(A) {
        if (typeof A == "number") return A;
        if (Pe8(A)) return qKB;
        if (ul1(A)) {
            var Q = typeof A.valueOf == "function" ? A.valueOf() : A;
            A = ul1(Q) ? Q + "" : Q
        }
        if (typeof A != "string") return A === 0 ? A : +A;
        A = A.replace(ze8, "");
        var B = $e8.test(A);
        return B || Ue8.test(A) ? we8(A.slice(2), B ? 2 : 8) : Ce8.test(A) ? qKB : +A
    }
    LKB.exports = je8
});

