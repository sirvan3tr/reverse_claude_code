function j_A(A, Q) {
    let B = Q || function(Y) {
            return Y.message
        },
        G = {
            _errors: []
        },
        Z = (Y) => {
            for (let J of Y.issues)
                if (J.code === "invalid_union" && J.errors.length) J.errors.map((X) => Z({
                    issues: X
                }));
                else if (J.code === "invalid_key") Z({
                issues: J.issues
            });
            else if (J.code === "invalid_element") Z({
                issues: J.issues
            });
            else if (J.path.length === 0) G._errors.push(B(J));
            else {
                let X = G,
                    I = 0;
                while (I < J.path.length) {
                    let W = J.path[I];
                    if (I !== J.path.length - 1) X[W] = X[W] || {
                        _errors: []
                    };
                    else X[W] = X[W] || {
                        _errors: []
                    }, X[W]._errors.push(B(J));
                    X = X[W], I++
                }
            }
        };
    return Z(A), G
}

