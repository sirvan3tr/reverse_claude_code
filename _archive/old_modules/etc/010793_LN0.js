async function LN0(A, Q = t1()) {
    try {
        if (!await nzB(Q)) return;
        let B = `**/${A}`,
            G = A.endsWith("/") ? `${A}sample-file.txt` : A;
        if (await b47(G, Q)) return;
        let Z = f47(),
            Y = jA(),
            J = v47(Z);
        if (!Y.existsSync(J)) Y.mkdirSync(J);
        if (Y.existsSync(Z)) {
            if (Y.readFileSync(Z, {
                    encoding: "utf-8"
                }).includes(B)) return;
            Y.appendFileSync(Z, `
${B}
`)
        } else Y.writeFileSync(Z, `${B}
`, {
            encoding: "utf-8",
            flush: !1
        })
    } catch (B) {
        t(B instanceof Error ? B : Error(String(B)))
    }
}
