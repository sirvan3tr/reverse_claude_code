var HN1 = U((v9Q) => {
    Object.defineProperty(v9Q, "__esModule", {
        value: !0
    });

    function e84() {
        let A = typeof WeakSet === "function",
            Q = A ? new WeakSet : [];

        function B(Z) {
            if (A) {
                if (Q.has(Z)) return !0;
                return Q.add(Z), !1
            }
            for (let Y = 0; Y < Q.length; Y++)
                if (Q[Y] === Z) return !0;
            return Q.push(Z), !1
        }

        function G(Z) {
            if (A) Q.delete(Z);
            else
                for (let Y = 0; Y < Q.length; Y++)
                    if (Q[Y] === Z) {
                        Q.splice(Y, 1);
                        break
                    }
        }
        return [B, G]
    }
    v9Q.memoBuilder = e84
});
