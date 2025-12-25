function Xq(A, Q, B = 0, G = null, Z = null, Y = !1) {
    switch (A.type) {
        case "blockquote":
            return V1.dim.italic((A.tokens ?? []).map((J) => Xq(J, Q, 0, null, null, Y)).join(""));
        case "code":
            if (Y) return A.text + iF;
            if (A.lang && RvA.supportsLanguage(A.lang)) return RvA.highlight(A.text, {
                language: A.lang
            }) + iF;
            else return k(`Language not supported while highlighting code, falling back to markdown: ${A.lang}`), RvA.highlight(A.text, {
                language: "markdown"
            }) + iF;
        case "codespan":
            return sQ("permission", Q)(A.text);
        case "em":
            return V1.italic((A.tokens ?? []).map((J) => Xq(J, Q, 0, null, null, Y)).join(""));
        case "strong":
            return V1.bold((A.tokens ?? []).map((J) => Xq(J, Q, 0, null, null, Y)).join(""));
        case "heading":
            switch (A.depth) {
                case 1:
                    return V1.bold.italic.underline((A.tokens ?? []).map((J) => Xq(J, Q, 0, null, null, Y)).join("")) + iF + iF;
                case 2:
                    return V1.bold((A.tokens ?? []).map((J) => Xq(J, Q, 0, null, null, Y)).join("")) + iF + iF;
                default:
                    return V1.bold((A.tokens ?? []).map((J) => Xq(J, Q, 0, null, null, Y)).join("")) + iF + iF
            }
        case "hr":
            return "---";
        case "image":
            return A.href;
        case "link": {
            if (A.href.startsWith("mailto:")) return A.href.replace(/^mailto:/, "");
            return BC0(A.href)
        }
        case "list":
            return A.items.map((J, X) => Xq(J, Q, B, A.ordered ? A.start + X : null, A, Y)).join("");
        case "list_item":
            return (A.tokens ?? []).map((J) => `${"  ".repeat(B)}${Xq(J,Q,B+1,G,A,Y)}`).join("");
        case "paragraph":
            return (A.tokens ?? []).map((J) => Xq(J, Q, 0, null, null, Y)).join("") + iF;
        case "space":
            return iF;
        case "br":
            return iF;
        case "text":
            if (Z?.type === "list_item") return `${G===null?"-":Ti5(B,G)+"."} ${A.tokens?A.tokens.map((J)=>Xq(J,Q,B,G,A,Y)).join(""):A.text}${iF}`;
            else return A.text;
        case "table": {
            let X = function(K) {
                    return wX(K?.map((V) => Xq(V, Q, 0, null, null, Y)).join("") ?? "")
                },
                J = A,
                I = J.header.map((K, V) => {
                    let H = R3(X(K.tokens));
                    for (let D of J.rows) {
                        let F = R3(X(D[V]?.tokens));
                        H = Math.max(H, F)
                    }
                    return Math.max(H, 3)
                }),
                W = "| ";
            return J.header.forEach((K, V) => {
                let H = K.tokens?.map(($) => Xq($, Q, 0, null, null, Y)).join("") ?? "",
                    D = X(K.tokens),
                    F = I[V],
                    E = J.align?.[V],
                    z;
                if (E === "center") {
                    let $ = F - R3(D),
                        L = Math.floor($ / 2),
                        N = $ - L;
                    z = " ".repeat(L) + H + " ".repeat(N)
                } else if (E === "right") {
                    let $ = F - R3(D);
                    z = " ".repeat($) + H
                } else z = H + " ".repeat(F - R3(D));
                W += z + " | "
            }), W = W.trimEnd() + iF, W += "|", I.forEach((K) => {
                let V = "-".repeat(K + 2);
                W += V + "|"
            }), W += iF, J.rows.forEach((K) => {
                W += "| ", K.forEach((V, H) => {
                    let D = V.tokens?.map((L) => Xq(L, Q, 0, null, null, Y)).join("") ?? "",
                        F = X(V.tokens),
                        E = I[H],
                        z = J.align?.[H],
                        $;
                    if (z === "center") {
                        let L = E - R3(F),
                            N = Math.floor(L / 2),
                            M = L - N;
                        $ = " ".repeat(N) + D + " ".repeat(M)
                    } else if (z === "right") {
                        let L = E - R3(F);
                        $ = " ".repeat(L) + D
                    } else $ = D + " ".repeat(E - R3(F));
                    W += $ + " | "
                }), W = W.trimEnd() + iF
            }), W + iF
        }
    }
    return ""
}

