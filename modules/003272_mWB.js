function mWB(A) {
    let Q = A.indexOf(";"),
        B = Q >= 0 ? A.slice(0, Q) : A,
        G = Q >= 0 ? A.slice(Q + 1) : "",
        Z = parseInt(B, 10);
    if (Z === ZT.SET_TITLE_AND_ICON) return {
        type: "title",
        action: {
            type: "both",
            title: G
        }
    };
    if (Z === ZT.SET_ICON) return {
        type: "title",
        action: {
            type: "iconName",
            name: G
        }
    };
    if (Z === ZT.SET_TITLE) return {
        type: "title",
        action: {
            type: "windowTitle",
            title: G
        }
    };
    if (Z === ZT.HYPERLINK) {
        let Y = G.split(";"),
            J = Y[0] ?? "",
            X = Y.slice(1).join(";");
        if (X === "") return {
            type: "link",
            action: {
                type: "end"
            }
        };
        let I = {};
        if (J)
            for (let W of J.split(":")) {
                let K = W.indexOf("=");
                if (K >= 0) I[W.slice(0, K)] = W.slice(K + 1)
            }
        return {
            type: "link",
            action: {
                type: "start",
                url: X,
                params: Object.keys(I).length > 0 ? I : void 0
            }
        }
    }
    return {
        type: "unknown",
        sequence: `\x1B]${A}`
    }
}

