function EtA(A, Q = {}, B) {
    let G = [],
        Z = A.textStyles ? {
            ...Q,
            ...A.textStyles
        } : Q;
    for (let Y of A.childNodes) {
        if (Y === void 0) continue;
        if (Y.nodeName === "#text") {
            if (Y.nodeValue.length > 0) G.push({
                text: Y.nodeValue,
                styles: Z,
                hyperlink: B
            })
        } else if (Y.nodeName === "ink-text" || Y.nodeName === "ink-virtual-text") G.push(...EtA(Y, Z, B));
        else if (Y.nodeName === "ink-link") {
            let J = Y.attributes.href;
            G.push(...EtA(Y, Z, J || B))
        }
    }
    return G
}

