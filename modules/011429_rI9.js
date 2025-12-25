function rI9() {
    let A = Zm(),
        Q = jA();
    try {
        Q.statSync(A)
    } catch {
        return []
    }
    let B = Q.readdirSync(A).filter((Z) => Z.isDirectory()).map((Z) => oI9(A, Z.name)),
        G = [];
    for (let Z of B) try {
        let Y = Q.readdirSync(Z).filter((J) => J.isFile() && J.name.endsWith(".jsonl") && !J.name.startsWith("agent-")).map((J) => oI9(Z, J.name));
        G.push(...Y)
    } catch (Y) {
        k(`Failed to read project directory ${Z}: ${Y instanceof Error?Y.message:String(Y)}`);
        continue
    }
    return G
}

