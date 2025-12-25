async function PWA(A, Q, B) {
    let G = A;
    return await Promise.all([...A.matchAll(fA5), ...A.matchAll(hA5)].map(async (Z) => {
        let Y = Z[1]?.trim();
        if (Y) try {
            let J = await V$(M9, {
                command: Y
            }, Q, TF({
                content: []
            }), "");
            if (J.behavior !== "allow") throw k(`Bash command permission check failed for command in ${B}: ${Y}. Error: ${J.message}`), new gx(`Bash command permission check failed for pattern "${Z[0]}": ${J.message||"Permission denied"}`);
            let {
                data: X
            } = await M9.call({
                command: Y
            }, Q), I = CQ2(X.stdout, X.stderr);
            G = G.replace(Z[0], I)
        } catch (J) {
            if (J instanceof gx) throw J;
            gA5(J, Z[0])
        }
    })), G
}

