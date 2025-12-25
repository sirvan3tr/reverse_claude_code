function LBQ(A, Q = [], B = dzA.DEFAULT) {
    let G = null,
        Z = [],
        Y = [];

    function J(I) {
        if (Array.isArray(Z)) Z.push(I);
        else if (G !== null) Z[G] = I
    }
    return Wq1(A, {
        onObjectBegin: () => {
            let I = {};
            J(I), Y.push(Z), Z = I, G = null
        },
        onObjectProperty: (I) => {
            G = I
        },
        onObjectEnd: () => {
            Z = Y.pop()
        },
        onArrayBegin: () => {
            let I = [];
            J(I), Y.push(Z), Z = I, G = null
        },
        onArrayEnd: () => {
            Z = Y.pop()
        },
        onLiteralValue: J,
        onError: (I, W, K) => {
            Q.push({
                error: I,
                offset: W,
                length: K
            })
        }
    }, B), Z[0]
}

