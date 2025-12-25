var Gy2 = U((ovZ, By2) => {
    var Th5 = TS2(),
        Ph5 = px2(),
        Sh5 = lx2(),
        xh5 = nx2(),
        yh5 = rx2(),
        vh5 = Ay2();
    By2.exports = JF0;

    function JF0(A) {
        YF0(this, JF0.defaults), YF0(this, A)
    }
    JF0.defaults = {
        parse: {
            json: Th5,
            yaml: Ph5,
            text: Sh5,
            binary: xh5
        },
        resolve: {
            file: yh5,
            http: vh5,
            external: !0
        },
        continueOnError: !1,
        dereference: {
            circular: !0,
            excludedPathMatcher: () => !1
        }
    };

    function YF0(A, Q) {
        if (Qy2(Q)) {
            let B = Object.keys(Q);
            for (let G = 0; G < B.length; G++) {
                let Z = B[G],
                    Y = Q[Z],
                    J = A[Z];
                if (Qy2(Y)) A[Z] = YF0(J || {}, Y);
                else if (Y !== void 0) A[Z] = Y
            }
        }
        return A
    }

    function Qy2(A) {
        return A && typeof A === "object" && !Array.isArray(A) && !(A instanceof RegExp) && !(A instanceof Date)
    }
});
