function p55(A, Q) {
    let B = Q,
        G = [],
        Z = [...A];
    while (Z.length > 0) {
        let Y = Z.shift(),
            {
                code: J,
                type: X,
                originalCode: I,
                wordDiff: W,
                matchedLine: K
            } = Y,
            V = {
                code: J,
                type: X,
                i: B,
                originalCode: I,
                wordDiff: W,
                matchedLine: K
            };
        switch (X) {
            case "nochange":
                B++, G.push(V);
                break;
            case "add":
                B++, G.push(V);
                break;
            case "remove": {
                G.push(V);
                let H = 0;
                while (Z[0]?.type === "remove") {
                    B++;
                    let D = Z.shift(),
                        {
                            code: F,
                            type: E,
                            originalCode: z,
                            wordDiff: $,
                            matchedLine: L
                        } = D,
                        N = {
                            code: F,
                            type: E,
                            i: B,
                            originalCode: z,
                            wordDiff: $,
                            matchedLine: L
                        };
                    G.push(N), H++
                }
                B -= H;
                break
            }
        }
    }
    return G
}
