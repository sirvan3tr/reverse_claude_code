function aY2({
    file_path: A,
    edits: Q
}) {
    if (Q.length === 0) return {
        file_path: A,
        edits: Q
    };
    try {
        let B = q4(A);
        if (!jA().existsSync(B)) return {
            file_path: A,
            edits: Q
        };
        let G = DJ0(B);
        return {
            file_path: A,
            edits: Q.map(({
                old_string: Z,
                new_string: Y,
                replace_all: J
            }) => {
                let X = VJ0(Y);
                if (G.includes(Z)) return {
                    old_string: Z,
                    new_string: X,
                    replace_all: J
                };
                let {
                    result: I,
                    appliedReplacements: W
                } = SI5(Z);
                if (G.includes(I)) {
                    let K = X;
                    for (let {
                            from: V,
                            to: H
                        }
                        of W) K = K.replaceAll(V, H);
                    return {
                        old_string: I,
                        new_string: K,
                        replace_all: J
                    }
                }
                return {
                    old_string: Z,
                    new_string: X,
                    replace_all: J
                }
            })
        }
    } catch (B) {
        t(B)
    }
    return {
        file_path: A,
        edits: Q
    }
}

