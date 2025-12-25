async function* IA1() {
    for (let B = Pg.length - 1; B >= 0; B--) yield Pg[B];
    let A = eDB(vQ(), "history.jsonl");
    if (!jA().existsSync(A)) return;
    for await (let B of f_0(A)) try {
        yield TB3(B)
    } catch (G) {
        k(`Failed to parse history line: ${G}`)
    }
}
