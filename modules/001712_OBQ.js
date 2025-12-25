function OBQ(A, Q, B, G) {
    let Z = Q.slice(),
        J = Iq1(A, []),
        X = void 0,
        I = void 0;
    while (Z.length > 0)
        if (I = Z.pop(), X = bmA(J, Z), X === void 0 && B !== void 0)
            if (typeof I === "string") B = {
                [I]: B
            };
            else B = [B];
    else break;
    if (!X) {
        if (B === void 0) throw Error("Can not delete in empty document");
        return Ce(A, {
            offset: J ? J.offset : 0,
            length: J ? J.length : 0,
            content: JSON.stringify(B)
        }, G)
    } else if (X.type === "object" && typeof I === "string" && Array.isArray(X.children)) {
        let W = bmA(X, [I]);
        if (W !== void 0)
            if (B === void 0) {
                if (!W.parent) throw Error("Malformed AST");
                let K = X.children.indexOf(W.parent),
                    V, H = W.parent.offset + W.parent.length;
                if (K > 0) {
                    let D = X.children[K - 1];
                    V = D.offset + D.length
                } else if (V = X.offset + 1, X.children.length > 1) H = X.children[1].offset;
                return Ce(A, {
                    offset: V,
                    length: H - V,
                    content: ""
                }, G)
            } else return Ce(A, {
                offset: W.offset,
                length: W.length,
                content: JSON.stringify(B)
            }, G);
        else {
            if (B === void 0) return [];
            let K = `${JSON.stringify(I)}: ${JSON.stringify(B)}`,
                V = G.getInsertionIndex ? G.getInsertionIndex(X.children.map((D) => D.children[0].value)) : X.children.length,
                H;
            if (V > 0) {
                let D = X.children[V - 1];
                H = {
                    offset: D.offset + D.length,
                    length: 0,
                    content: "," + K
                }
            } else if (X.children.length === 0) H = {
                offset: X.offset + 1,
                length: 0,
                content: K
            };
            else H = {
                offset: X.offset + 1,
                length: 0,
                content: K + ","
            };
            return Ce(A, H, G)
        }
    } else if (X.type === "array" && typeof I === "number" && Array.isArray(X.children)) {
        let W = I;
        if (W === -1) {
            let K = `${JSON.stringify(B)}`,
                V;
            if (X.children.length === 0) V = {
                offset: X.offset + 1,
                length: 0,
                content: K
            };
            else {
                let H = X.children[X.children.length - 1];
                V = {
                    offset: H.offset + H.length,
                    length: 0,
                    content: "," + K
                }
            }
            return Ce(A, V, G)
        } else if (B === void 0 && X.children.length >= 0) {
            let K = I,
                V = X.children[K],
                H;
            if (X.children.length === 1) H = {
                offset: X.offset + 1,
                length: X.length - 2,
                content: ""
            };
            else if (X.children.length - 1 === K) {
                let D = X.children[K - 1],
                    F = D.offset + D.length,
                    E = X.offset + X.length;
                H = {
                    offset: F,
                    length: E - 2 - F,
                    content: ""
                }
            } else H = {
                offset: V.offset,
                length: X.children[K + 1].offset - V.offset,
                content: ""
            };
            return Ce(A, H, G)
        } else if (B !== void 0) {
            let K, V = `${JSON.stringify(B)}`;
            if (!G.isArrayInsertion && X.children.length > I) {
                let H = X.children[I];
                K = {
                    offset: H.offset,
                    length: H.length,
                    content: V
                }
            } else if (X.children.length === 0 || I === 0) K = {
                offset: X.offset + 1,
                length: 0,
                content: X.children.length === 0 ? V : V + ","
            };
            else {
                let H = I > X.children.length ? X.children.length : I,
                    D = X.children[H - 1];
                K = {
                    offset: D.offset + D.length,
                    length: 0,
                    content: "," + V
                }
            }
            return Ce(A, K, G)
        } else throw Error(`Can not ${B===void 0?"remove":G.isArrayInsertion?"insert":"modify"} Array index ${W} as length is not sufficient`)
    } else throw Error(`Can not add ${typeof I!=="number"?"index":"property"} to parent of type ${X.type}`)
}

