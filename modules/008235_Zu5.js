function Zu5(A, Q) {
    let B = Q.errors.filter((X) => X.code === "invalid_type" && X.received === "undefined" && X.message === "Required").map((X) => Ev2(X.path)),
        G = Q.errors.filter((X) => X.code === "unrecognized_keys").flatMap((X) => X.keys),
        Z = Q.errors.filter((X) => X.code === "invalid_type" && ("received" in X) && X.received !== "undefined" && X.message !== "Required").map((X) => {
            let I = X;
            return {
                param: Ev2(X.path),
                expected: I.expected,
                received: I.received
            }
        }),
        Y = Q.message,
        J = [];
    if (B.length > 0) {
        let X = B.map((I) => `The required parameter \`${I}\` is missing`);
        J.push(...X)
    }
    if (G.length > 0) {
        let X = G.map((I) => `An unexpected parameter \`${I}\` was provided`);
        J.push(...X)
    }
    if (Z.length > 0) {
        let X = Z.map(({
            param: I,
            expected: W,
            received: K
        }) => `The parameter \`${I}\` type is expected as \`${W}\` but provided as \`${K}\``);
        J.push(...X)
    }
    if (J.length > 0) Y = `${A} failed due to the following ${J.length>1?"issues":"issue"}:
${J.join(`
`)}`;
    return Y
}
