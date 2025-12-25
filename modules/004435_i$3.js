async function i$3(A, Q, B) {
    let G = [gv(`--${B}`, "utf-8"), ...Q.flatMap((Y) => [gv(`\r
`, "utf-8"), gv(p$3(Y.headers), "utf-8"), gv(`\r
`, "utf-8"), Y.body, gv(`\r
--${B}`, "utf-8")]), gv(`--\r
\r
`, "utf-8")],
        Z = l$3(G);
    if (Z) A.headers.set("Content-Length", Z);
    A.body = await sxB(G)
}

