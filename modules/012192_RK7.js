async function RK7(A, Q, B) {
    let G = new Set(Object.keys(Q.configs)),
        Z = new Set(Object.keys(A)),
        Y = [...G].filter((z) => !Z.has(z)),
        J = [...Z].filter((z) => !G.has(z)),
        I = [...G].filter((z) => Z.has(z)).filter((z) => {
            let $ = Q.configs[z],
                L = A[z];
            if (!$ || !L) return !0;
            let N = MR0(L);
            return !j82($, N)
        }),
        W = [],
        K = [],
        V = {},
        H = [...Q.clients],
        D = [...Q.tools];
    for (let z of [...Y, ...I]) {
        let $ = H.find((M) => M.name === z),
            L = Q.configs[z];
        if ($ && L) {
            if ($.type === "connected") try {
                await $.cleanup()
            } catch (M) {
                t(M instanceof Error ? M : Error(String(M)))
            }
            await Lm(z, L)
        }
        let N = `mcp__${z}__`;
        if (D = D.filter((M) => !M.name.startsWith(N)), H = H.filter((M) => M.name !== z), Y.includes(z)) W.push(z)
    }
    for (let z of [...J, ...I]) {
        let $ = A[z];
        if (!$) continue;
        let L = MR0($);
        if ($.type === "sdk") {
            K.push(z);
            continue
        }
        try {
            let N = await Nm(z, L);
            if (H.push(N), N.type === "connected") {
                let M = await JKA(N);
                D.push(...M)
            } else if (N.type === "failed") V[z] = N.error || "Connection failed";
            K.push(z)
        } catch (N) {
            let M = N instanceof Error ? N.message : String(N);
            V[z] = M, t(N instanceof Error ? N : Error(M))
        }
    }
    let F = {};
    for (let z of Z) {
        let $ = A[z];
        if ($) F[z] = MR0($)
    }
    let E = {
        clients: H,
        tools: D,
        configs: F
    };
    return B((z) => {
        let $ = new Set([...Object.keys(Q.configs), ...Object.keys(F)]),
            L = z.mcp.tools.filter((M) => {
                for (let R of $)
                    if (M.name.startsWith(`mcp__${R}__`)) return !1;
                return !0
            }),
            N = z.mcp.clients.filter((M) => {
                return !$.has(M.name)
            });
        return {
            ...z,
            mcp: {
                ...z.mcp,
                tools: [...L, ...D],
                clients: [...N, ...H]
            }
        }
    }), {
        response: {
            added: K,
            removed: W,
            errors: V
        },
        newState: E
    }
}
