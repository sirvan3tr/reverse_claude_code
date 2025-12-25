function g99(A, {
    verbose: Q,
    theme: B
}) {
    let {
        command: G
    } = A;
    if (!G) return null;
    let Z = G;
    if (G.includes(`"$(cat <<'EOF'`)) {
        let Y = G.match(/^(.*?)"?\$\(cat <<'EOF'\n([\s\S]*?)\n\s*EOF\n\s*\)"(.*)$/);
        if (Y && Y[1] && Y[2]) {
            let J = Y[1],
                X = Y[2],
                I = Y[3] || "";
            Z = `${J.trim()} "${X.trim()}"${I.trim()}`
        }
    }
    if (!Q) {
        let Y = Z.split(`
`),
            J = Y.length > h99,
            X = Z.length > Mq0;
        if (J || X) {
            let I = Z;
            if (J) I = Y.slice(0, h99).join(`
`);
            if (I.length > Mq0) I = I.slice(0, Mq0);
            return BZ.createElement(C, null, I.trim(), "…")
        }
    }
    return Z
}

