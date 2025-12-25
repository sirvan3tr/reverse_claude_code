var j7B = U((R7B) => {
    Object.defineProperty(R7B, "__esModule", {
        value: !0
    });
    R7B.callWithTimeout = R7B.TimeoutError = void 0;
    class bsA extends Error {
        constructor(A) {
            super(A);
            Object.setPrototypeOf(this, bsA.prototype)
        }
    }
    R7B.TimeoutError = bsA;

    function Ui8(A, Q) {
        let B, G = new Promise(function(Y, J) {
            B = setTimeout(function() {
                J(new bsA("Operation timed out."))
            }, Q)
        });
        return Promise.race([A, G]).then((Z) => {
            return clearTimeout(B), Z
        }, (Z) => {
            throw clearTimeout(B), Z
        })
    }
    R7B.callWithTimeout = Ui8
});
