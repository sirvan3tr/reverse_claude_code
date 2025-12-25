var vhB = U((_hG, yhB) => {
    var b10 = Zz(),
        bO3 = HR(),
        xhB = pRA(),
        fO3 = (A, Q) => {
            A = new bO3(A, Q);
            let B = new b10("0.0.0");
            if (A.test(B)) return B;
            if (B = new b10("0.0.0-0"), A.test(B)) return B;
            B = null;
            for (let G = 0; G < A.set.length; ++G) {
                let Z = A.set[G],
                    Y = null;
                if (Z.forEach((J) => {
                        let X = new b10(J.semver.version);
                        switch (J.operator) {
                            case ">":
                                if (X.prerelease.length === 0) X.patch++;
                                else X.prerelease.push(0);
                                X.raw = X.format();
                            case "":
                            case ">=":
                                if (!Y || xhB(X, Y)) Y = X;
                                break;
                            case "<":
                            case "<=":
                                break;
                            default:
                                throw Error(`Unexpected operation: ${J.operator}`)
                        }
                    }), Y && (!B || xhB(B, Y))) B = Y
            }
            if (B && A.test(B)) return B;
            return null
        };
    yhB.exports = fO3
});
