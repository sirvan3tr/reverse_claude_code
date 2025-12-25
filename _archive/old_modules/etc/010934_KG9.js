var KG9 = U((N87) => {
    var jG = Ls(),
        YG9 = o79(),
        JG9 = s79(),
        XG9 = e79(),
        IG9 = QG9(),
        vbA = tN0(),
        jH1 = qs(),
        $87 = BG9();

    function GG9(A) {
        return unescape(encodeURIComponent(A)).length
    }

    function kbA(A, Q, B) {
        let G = [],
            Z;
        while ((Z = A.exec(B)) !== null) G.push({
            data: Z[0],
            index: Z.index,
            mode: Q,
            length: Z[0].length
        });
        return G
    }

    function WG9(A) {
        let Q = kbA(vbA.NUMERIC, jG.NUMERIC, A),
            B = kbA(vbA.ALPHANUMERIC, jG.ALPHANUMERIC, A),
            G, Z;
        if (jH1.isKanjiModeEnabled()) G = kbA(vbA.BYTE, jG.BYTE, A), Z = kbA(vbA.KANJI, jG.KANJI, A);
        else G = kbA(vbA.BYTE_KANJI, jG.BYTE, A), Z = [];
        return Q.concat(B, G, Z).sort(function(J, X) {
            return J.index - X.index
        }).map(function(J) {
            return {
                data: J.data,
                mode: J.mode,
                length: J.length
            }
        })
    }

    function IL0(A, Q) {
        switch (Q) {
            case jG.NUMERIC:
                return YG9.getBitsLength(A);
            case jG.ALPHANUMERIC:
                return JG9.getBitsLength(A);
            case jG.KANJI:
                return IG9.getBitsLength(A);
            case jG.BYTE:
                return XG9.getBitsLength(A)
        }
    }

    function U87(A) {
        return A.reduce(function(Q, B) {
            let G = Q.length - 1 >= 0 ? Q[Q.length - 1] : null;
            if (G && G.mode === B.mode) return Q[Q.length - 1].data += B.data, Q;
            return Q.push(B), Q
        }, [])
    }

    function w87(A) {
        let Q = [];
        for (let B = 0; B < A.length; B++) {
            let G = A[B];
            switch (G.mode) {
                case jG.NUMERIC:
                    Q.push([G, {
                        data: G.data,
                        mode: jG.ALPHANUMERIC,
                        length: G.length
                    }, {
                        data: G.data,
                        mode: jG.BYTE,
                        length: G.length
                    }]);
                    break;
                case jG.ALPHANUMERIC:
                    Q.push([G, {
                        data: G.data,
                        mode: jG.BYTE,
                        length: G.length
                    }]);
                    break;
                case jG.KANJI:
                    Q.push([G, {
                        data: G.data,
                        mode: jG.BYTE,
                        length: GG9(G.data)
                    }]);
                    break;
                case jG.BYTE:
                    Q.push([{
                        data: G.data,
                        mode: jG.BYTE,
                        length: GG9(G.data)
                    }])
            }
        }
        return Q
    }

    function q87(A, Q) {
        let B = {},
            G = {
                start: {}
            },
            Z = ["start"];
        for (let Y = 0; Y < A.length; Y++) {
            let J = A[Y],
                X = [];
            for (let I = 0; I < J.length; I++) {
                let W = J[I],
                    K = "" + Y + I;
                X.push(K), B[K] = {
                    node: W,
                    lastCount: 0
                }, G[K] = {};
                for (let V = 0; V < Z.length; V++) {
                    let H = Z[V];
                    if (B[H] && B[H].node.mode === W.mode) G[H][K] = IL0(B[H].lastCount + W.length, W.mode) - IL0(B[H].lastCount, W.mode), B[H].lastCount += W.length;
                    else {
                        if (B[H]) B[H].lastCount = W.length;
                        G[H][K] = IL0(W.length, W.mode) + 4 + jG.getCharCountIndicator(W.mode, Q)
                    }
                }
            }
            Z = X
        }
        for (let Y = 0; Y < Z.length; Y++) G[Z[Y]].end = 0;
        return {
            map: G,
            table: B
        }
    }

    function ZG9(A, Q) {
        let B, G = jG.getBestModeForData(A);
        if (B = jG.from(Q, G), B !== jG.BYTE && B.bit < G.bit) throw Error('"' + A + '" cannot be encoded with mode ' + jG.toString(B) + `.
 Suggested mode is: ` + jG.toString(G));
        if (B === jG.KANJI && !jH1.isKanjiModeEnabled()) B = jG.BYTE;
        switch (B) {
            case jG.NUMERIC:
                return new YG9(A);
            case jG.ALPHANUMERIC:
                return new JG9(A);
            case jG.KANJI:
                return new IG9(A);
            case jG.BYTE:
                return new XG9(A)
        }
    }
    N87.fromArray = function(Q) {
        return Q.reduce(function(B, G) {
            if (typeof G === "string") B.push(ZG9(G, null));
            else if (G.data) B.push(ZG9(G.data, G.mode));
            return B
        }, [])
    };
    N87.fromString = function(Q, B) {
        let G = WG9(Q, jH1.isKanjiModeEnabled()),
            Z = w87(G),
            Y = q87(Z, B),
            J = $87.find_path(Y.map, "start", "end"),
            X = [];
        for (let I = 1; I < J.length - 1; I++) X.push(Y.table[J[I]].node);
        return N87.fromArray(U87(X))
    };
    N87.rawSplit = function(Q) {
        return N87.fromArray(WG9(Q, jH1.isKanjiModeEnabled()))
    }
});
