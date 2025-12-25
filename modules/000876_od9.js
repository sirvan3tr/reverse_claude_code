var od9 = (A, Q, B, G) => {
        if (B === "length" || B === "prototype") return;
        if (B === "arguments" || B === "caller") return;
        let Z = Object.getOwnPropertyDescriptor(A, B),
            Y = Object.getOwnPropertyDescriptor(Q, B);
        if (!rd9(Z, Y) && G) return;
        Object.defineProperty(A, B, Y)
    },
    rd9 = function(A, Q) {
        return A === void 0 || A.configurable || A.writable === Q.writable && A.enumerable === Q.enumerable && A.configurable === Q.configurable && (A.writable || A.value === Q.value)
    },
    sd9 = (A, Q) => {
        let B = Object.getPrototypeOf(Q);
        if (B === Object.getPrototypeOf(A)) return;
        Object.setPrototypeOf(A, B)
    },
    td9 = (A, Q) => `/* Wrapped ${A}*/
${Q}`,
    ed9, Ap9, Qp9 = (A, Q, B) => {
        let G = B === "" ? "" : `with ${B.trim()}() `,
            Z = td9.bind(null, G, Q.toString());
        Object.defineProperty(Z, "name", Ap9), Object.defineProperty(A, "toString", {
            ...ed9,
            value: Z
        })
    };
