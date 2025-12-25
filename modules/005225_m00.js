async function m00(A, Q) {
    if (!u00()) return await Q();
    let B = GJ(A.filter((J) => {
            if (J.type !== "user") return !0;
            if (J.isMeta) return !1;
            return !0
        })),
        G = mT3(B.map((J) => J.message.content), xmB),
        Z = vmB(process.env.CLAUDE_CODE_TEST_FIXTURES_ROOT ?? t1(), `fixtures/${G.map((J)=>ymB("sha1").update(JSON.stringify(J)).digest("hex").slice(0,6)).join("-")}.json`);
    if (jA().existsSync(Z)) {
        let J = JSON.parse(jA().readFileSync(Z, {
            encoding: "utf8"
        }));
        return J.output.forEach(uT3), J.output.map((X, I) => SmB(X, pT3, I))
    }
    if (DQ.isCI) throw Error(`Anthropic API fixture missing: ${Z}. Re-run npm test locally, then commit the result. Input messages:
${JSON.stringify(G,null,2)}`);
    let Y = await Q();
    if (DQ.isCI) return Y;
    if (!jA().existsSync(B91(Z))) jA().mkdirSync(B91(Z));
    return jA().writeFileSync(Z, JSON.stringify({
        input: G,
        output: Y.map((J, X) => SmB(J, xmB, X))
    }, null, 2), {
        encoding: "utf8",
        flush: !1
    }), Y
}

