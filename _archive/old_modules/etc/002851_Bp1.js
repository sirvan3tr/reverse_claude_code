var Bp1 = U((zQB) => {
    Object.defineProperty(zQB, "__esModule", {
        value: !0
    });
    zQB.loggingErrorHandler = void 0;
    var iy8 = y9();

    function ny8() {
        return (A) => {
            iy8.diag.error(ay8(A))
        }
    }
    zQB.loggingErrorHandler = ny8;

    function ay8(A) {
        if (typeof A === "string") return A;
        else return JSON.stringify(oy8(A))
    }

    function oy8(A) {
        let Q = {},
            B = A;
        while (B !== null) Object.getOwnPropertyNames(B).forEach((G) => {
            if (Q[G]) return;
            let Z = B[G];
            if (Z) Q[G] = String(Z)
        }), B = Object.getPrototypeOf(B);
        return Q
    }
});
