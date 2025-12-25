var xdB = (A, Q) => {
        A.name = "$ZodError", Object.defineProperty(A, "_zod", {
            value: A._zod,
            enumerable: !1
        }), Object.defineProperty(A, "issues", {
            value: Q,
            enumerable: !1
        }), Object.defineProperty(A, "message", {
            get() {
                return JSON.stringify(Q, HQ0, 2)
            },
            enumerable: !0
        })
    },
    R_A, VIA;
