function jk2(A) {
    let Q = [/^timeout\s+\d+[smhd]?\s+/, /^time\s+/, /^nice\s+-n\s+-?\d+\s+/, /^nohup\s+/],
        B = /^([A-Za-z_][A-Za-z0-9_]*)=([A-Za-z0-9_./:-]+)\s+/,
        G = A,
        Z = "";
    while (G !== Z) {
        Z = G;
        for (let Y of Q) G = G.replace(Y, "");
        process.env.ENABLE_BASH_ENV_VAR_MATCHING
    }
    return G.trim()
}

