function Iq1(A, Q = [], B = dzA.DEFAULT) {
    let G = {
        type: "array",
        offset: -1,
        length: -1,
        children: [],
        parent: void 0
    };

    function Z(I) {
        if (G.type === "property") G.length = I - G.offset, G = G.parent
    }

    function Y(I) {
        return G.children.push(I), I
    }
    Wq1(A, {
        onObjectBegin: (I) => {
            G = Y({
                type: "object",
                offset: I,
                length: -1,
                parent: G,
                children: []
            })
        },
        onObjectProperty: (I, W, K) => {
            G = Y({
                type: "property",
                offset: W,
                length: -1,
                parent: G,
                children: []
            }), G.children.push({
                type: "string",
                value: I,
                offset: W,
                length: K,
                parent: G
            })
        },
        onObjectEnd: (I, W) => {
            Z(I + W), G.length = I + W - G.offset, G = G.parent, Z(I + W)
        },
        onArrayBegin: (I, W) => {
            G = Y({
                type: "array",
                offset: I,
                length: -1,
                parent: G,
                children: []
            })
        },
        onArrayEnd: (I, W) => {
            G.length = I + W - G.offset, G = G.parent, Z(I + W)
        },
        onLiteralValue: (I, W, K) => {
            Y({
                type: fB4(I),
                offset: W,
                length: K,
                parent: G,
                value: I
            }), Z(W + K)
        },
        onSeparator: (I, W, K) => {
            if (G.type === "property") {
                if (I === ":") G.colonOffset = W;
                else if (I === ",") Z(W)
            }
        },
        onError: (I, W, K) => {
            Q.push({
                error: I,
                offset: W,
                length: K
            })
        }
    }, B);
    let X = G.children[0];
    if (X) delete X.parent;
    return X
}

