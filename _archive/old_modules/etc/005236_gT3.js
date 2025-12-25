async function gT3(A, Q, B) {
    if (!u00()) return await B();
    let G = ymB("sha1").update(JSON.stringify(A)).digest("hex").slice(0, 12),
        Z = vmB(process.env.CLAUDE_CODE_TEST_FIXTURES_ROOT ?? t1(), `fixtures/${Q}-${G}.json`);
    if (jA().existsSync(Z)) return JSON.parse(jA().readFileSync(Z, {
        encoding: "utf8"
    }));
    if (DQ.isCI) throw Error(`Fixture missing: ${Z}. Re-run npm test locally, then commit the result.`);
    let Y = await B();
    if (!jA().existsSync(B91(Z))) jA().mkdirSync(B91(Z));
    return jA().writeFileSync(Z, JSON.stringify(Y, null, 2), {
        encoding: "utf8",
        flush: !1
    }), Y
}
