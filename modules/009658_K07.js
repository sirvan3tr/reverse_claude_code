function K07(A, Q) {
    let B = [],
        G = {},
        Z = Q;
    for (let Y of A)
        if (Y.type === "text") B.push(Y.text);
        else if (Y.type === "image" && Y.source.type === "base64") {
        let J = Z++;
        G[J] = {
            id: J,
            type: "image",
            content: Y.source.data,
            mediaType: Y.source.media_type
        }
    }
    return {
        text: B.join(" ").trim(),
        pastedContents: G,
        nextPasteId: Z
    }
}
