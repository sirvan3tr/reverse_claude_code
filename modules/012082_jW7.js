function jW7() {
    let A = yfA(),
        Q = {
            messages: 0,
            errors: 0
        },
        B = Zm(),
        G = jA();
    try {
        if (!G.existsSync(B)) return Q;
        let Y = G.readdirSync(B).filter((J) => J.isDirectory()).map((J) => $q(B, J.name));
        for (let J of Y) try {
            let X = oD1(J, A, ".jsonl", G);
            Q.messages += X.messages, Q.errors += X.errors;
            let I = $q(J, "bash-outputs");
            if (G.existsSync(I)) try {
                let W = G.readdirSync(I);
                for (let K of W)
                    if (K.isDirectory()) {
                        let V = $q(I, K.name),
                            H = oD1(V, A, ".txt", G);
                        Q.messages += H.messages, Q.errors += H.errors
                    } if (G.isDirEmptySync(I)) G.rmdirSync(I)
            } catch {
                Q.errors++
            }
            if (G.existsSync(J)) try {
                let W = G.readdirSync(J);
                for (let K of W) {
                    if (!K.isDirectory()) continue;
                    if (K.name === "bash-outputs") continue;
                    let V = $q(J, K.name, O50);
                    if (!G.existsSync(V)) continue;
                    try {
                        let H = G.readdirSync(V);
                        for (let D of H) {
                            if (!D.isDirectory()) continue;
                            let F = $q(V, D.name),
                                E = oD1(F, A, "", G);
                            Q.messages += E.messages, Q.errors += E.errors;
                            try {
                                if (G.isDirEmptySync(F)) G.rmdirSync(F)
                            } catch {}
                        }
                        try {
                            if (G.isDirEmptySync(V)) G.rmdirSync(V)
                        } catch {}
                        try {
                            let D = $q(J, K.name);
                            if (G.isDirEmptySync(D)) G.rmdirSync(D)
                        } catch {}
                    } catch {}
                }
            } catch {
                Q.errors++
            }
            try {
                if (G.isDirEmptySync(J)) G.rmdirSync(J)
            } catch {}
        } catch {
            Q.errors++;
            continue
        }
    } catch {
        Q.errors++
    }
    return Q
}

