var QeQ = U((T9G, AeQ) => {
    var cm1 = aE(),
        kT8 = RM(),
        etQ = gqA(),
        bT8 = (A, Q) => {
            A = new kT8(A, Q);
            let B = new cm1("0.0.0");
            if (A.test(B)) return B;
            if (B = new cm1("0.0.0-0"), A.test(B)) return B;
            B = null;
            for (let G = 0; G < A.set.length; ++G) {
                let Z = A.set[G],
                    Y = null;
                if (Z.forEach((J) => {
                        let X = new cm1(J.semver.version);
                        switch (J.operator) {
                            case ">":
                                if (X.prerelease.length === 0) X.patch++;
                                else X.prerelease.push(0);
                                X.raw = X.format();
                            case "":
                            case ">=":
                                if (!Y || etQ(X, Y)) Y = X;
                                break;
                            case "<":
                            case "<=":
                                break;
                            default:
                                throw Error(`Unexpected operation: ${J.operator}`)
                        }
                    }), Y && (!B || etQ(B, Y))) B = Y
            }
            if (B && A.test(B)) return B;
            return null
        };
    AeQ.exports = bT8
});
