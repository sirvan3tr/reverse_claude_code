function KE0(A) {
    let Q = [],
        {
            processedCommand: B,
            heredocs: G
        } = XM0(A),
        Z = sI(B.replaceAll('"', `"${VM0}`).replaceAll("'", `'${KM0}`).replaceAll(`
`, `
${IM0}
`).replaceAll("\\(", vW9).replaceAll("\\)", kW9), (J) => `$${J}`);
    if (!Z.success) throw Error(`Failed to parse command: ${Z.error}`);
    let Y = Z.tokens;
    if (Y.length === 0) return [];
    try {
        for (let I of Y) {
            if (typeof I === "string") {
                if (Q.length > 0 && typeof Q[Q.length - 1] === "string") {
                    if (I === IM0) Q.push(null);
                    else Q[Q.length - 1] += " " + I;
                    continue
                }
            } else if ("op" in I && I.op === "glob") {
                if (Q.length > 0 && typeof Q[Q.length - 1] === "string") {
                    Q[Q.length - 1] += " " + I.pattern;
                    continue
                }
            }
            Q.push(I)
        }
        let X = Q.map((I) => {
            if (I === null) return null;
            if (typeof I === "string") return I;
            if ("comment" in I) return "#" + I.comment;
            if ("op" in I && I.op === "glob") return I.pattern;
            if ("op" in I) return I.op;
            return null
        }).filter((I) => I !== null).map((I) => {
            return I.replaceAll(`${KM0}`, "'").replaceAll(`${VM0}`, '"').replaceAll(`
${IM0}
`, `
`).replaceAll(vW9, "\\(").replaceAll(kW9, "\\)")
        });
        return xW9(X, G)
    } catch (J) {
        return [A]
    }
}

