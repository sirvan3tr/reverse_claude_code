function OY2(A, Q, B, G, Z) {
    let Y = Q.href,
        J = Q.title || null,
        X = A[1].replace(Z.other.outputLinkReplace, "$1");
    if (A[0].charAt(0) !== "!") {
        G.state.inLink = !0;
        let I = {
            type: "link",
            raw: B,
            href: Y,
            title: J,
            text: X,
            tokens: G.inlineTokens(X)
        };
        return G.state.inLink = !1, I
    }
    return {
        type: "image",
        raw: B,
        href: Y,
        title: J,
        text: X
    }
}

