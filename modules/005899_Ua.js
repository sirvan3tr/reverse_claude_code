var Ua = U((seG, NiB) => {
    NiB.exports = function A(Q, B) {
        if (Q === B) return !0;
        if (Q && B && typeof Q == "object" && typeof B == "object") {
            if (Q.constructor !== B.constructor) return !1;
            var G, Z, Y;
            if (Array.isArray(Q)) {
                if (G = Q.length, G != B.length) return !1;
                for (Z = G; Z-- !== 0;)
                    if (!A(Q[Z], B[Z])) return !1;
                return !0
            }
            if (Q.constructor === RegExp) return Q.source === B.source && Q.flags === B.flags;
            if (Q.valueOf !== Object.prototype.valueOf) return Q.valueOf() === B.valueOf();
            if (Q.toString !== Object.prototype.toString) return Q.toString() === B.toString();
            if (Y = Object.keys(Q), G = Y.length, G !== Object.keys(B).length) return !1;
            for (Z = G; Z-- !== 0;)
                if (!Object.prototype.hasOwnProperty.call(B, Y[Z])) return !1;
            for (Z = G; Z-- !== 0;) {
                var J = Y[Z];
                if (!A(Q[J], B[J])) return !1
            }
            return !0
        }
        return Q !== Q && B !== B
    }
});
