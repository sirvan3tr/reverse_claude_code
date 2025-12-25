function sXQ(A, Q) {
    return {
        name: `${A.name}-with-${Q.name}-fallback`,
        read() {
            let B = A.read();
            if (B !== null && B !== void 0) return B;
            return Q.read() || {}
        },
        update(B) {
            let G = A.read(),
                Z = A.update(B);
            if (Z.success) {
                if (G === null) Q.delete();
                return Z
            }
            let Y = Q.update(B);
            if (Y.success) return {
                success: !0,
                warning: Y.warning
            };
            return {
                success: !1
            }
        },
        delete() {
            let B = A.delete(),
                G = Q.delete();
            return B || G
        }
    }
}
