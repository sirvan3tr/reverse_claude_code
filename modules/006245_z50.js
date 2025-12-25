function z50(A) {
    for (let Q of A) {
        if (Q.type !== "user" || Q.isMeta) continue;
        if ("isCompactSummary" in Q && Q.isCompactSummary) continue;
        let B = Q.message?.content;
        if (!B) continue;
        let G = "";
        if (typeof B === "string") G = B;
        else if (Array.isArray(B)) G = B.find((X) => X.type === "text")?.text || "";
        if (!G) continue;
        let Z = Q9(G, "command-name");
        if (Z) {
            let J = Z.replace(/^\//, "");
            if (va().has(J)) continue;
            else {
                let X = Q9(G, "command-args");
                if (!X || X.trim() === "") continue
            }
        }
        if (G.match(/^<local-command-stdout>/)) continue;
        if (G.match(/^<session-start-hook>/)) continue;
        let Y = Q9(G, "bash-input");
        if (Y) return `! ${Y}`;
        return G
    }
    return
}

