var ed0 = (A, Q = []) => {
        if (!Array.isArray(Q)) return [A];
        return [A, ...Q]
    },
    Ac9, Qc9 = (A) => {
        if (typeof A !== "string" || Ac9.test(A)) return A;
        return `"${A.replaceAll('"',"\\\"")}"`
    },
    x$1 = (A, Q) => ed0(A, Q).join(" "),
    y$1 = (A, Q) => ed0(A, Q).map((B) => Qc9(B)).join(" "),
    Bc9, sd0 = (A) => {
        let Q = typeof A;
        if (Q === "string") return A;
        if (Q === "number") return String(A);
        if (Q === "object" && A !== null && !(A instanceof ep9) && "stdout" in A) {
            let B = typeof A.stdout;
            if (B === "string") return A.stdout;
            if (tp9.isBuffer(A.stdout)) return A.stdout.toString();
            throw TypeError(`Unexpected "${B}" stdout in template expression`)
        }
        throw TypeError(`Unexpected "${Q}" in template expression`)
    },
    td0 = (A, Q, B) => B || A.length === 0 || Q.length === 0 ? [...A, ...Q] : [...A.slice(0, -1), `${A.at(-1)}${Q[0]}`, ...Q.slice(1)],
    Gc9 = ({
        templates: A,
        expressions: Q,
        tokens: B,
        index: G,
        template: Z
    }) => {
        let Y = Z ?? A.raw[G],
            J = Y.split(Bc9).filter(Boolean),
            X = td0(B, J, Y.startsWith(" "));
        if (G === Q.length) return X;
        let I = Q[G],
            W = Array.isArray(I) ? I.map((K) => sd0(K)) : [sd0(I)];
        return td0(X, W, Y.endsWith(" "))
    },
    v$1 = (A, Q) => {
        let B = [];
        for (let [G, Z] of A.entries()) B = Gc9({
            templates: A,
            expressions: Q,
            tokens: B,
            index: G,
            template: Z
        });
        return B
    };
