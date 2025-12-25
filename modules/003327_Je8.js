function Je8(A) {
    let B = new EeA().feed(A),
        G = [],
        Z;
    for (let Y of B) {
        if (Y.type === "link") {
            if (Y.action.type === "start") Z = Y.action.url;
            else Z = void 0;
            continue
        }
        if (Y.type === "text") {
            let J = Y.graphemes.map((W) => W.value).join("");
            if (!J) continue;
            let X = Xe8(Y.style);
            if (Z) X.hyperlink = Z;
            let I = G[G.length - 1];
            if (I && We8(I.props, X)) I.text += J;
            else G.push({
                text: J,
                props: X
            })
        }
    }
    return G
}

