function Hl1(A, Q) {
    let B;
    return (G) => {
        let {
            terminalWidth: Z,
            terminalRows: Y,
            isTTY: J,
            ink2: X,
            prevScreen: I
        } = G, W = A.yogaNode?.getComputedHeight(), K = A.yogaNode?.getComputedWidth(), V = W === void 0 || !Number.isFinite(W) || W < 0, H = K === void 0 || !Number.isFinite(K) || K < 0;
        if (!A.yogaNode || V || H) {
            if (A.yogaNode && (V || H)) k(`Invalid yoga dimensions: width=${K}, height=${W}, childNodes=${A.childNodes.length}, terminalWidth=${Z}, terminalRows=${Y}`);
            return {
                output: "",
                outputHeight: 0,
                staticOutput: "",
                rows: Y,
                columns: Z,
                cursorVisible: !0,
                screen: UYA(Z, 0, Q),
                viewport: {
                    width: Z,
                    height: 0
                },
                cursor: {
                    x: 0,
                    y: 0,
                    visible: !0
                }
            }
        }
        let D = new dNA({
                width: Math.floor(A.yogaNode.getComputedWidth()),
                height: Math.floor(A.yogaNode.getComputedHeight()),
                ink2: X,
                stylePool: Q
            }),
            F = A.dirty;
        Al1(A, D, {
            skipStaticElements: !0,
            prevScreen: I,
            ink2: X
        });
        let E, z = A.staticNode,
            $ = z?.yogaNode?.getComputedHeight(),
            L = z?.yogaNode?.getComputedWidth(),
            N = $ !== void 0 && Number.isFinite($) && $ >= 0 && L !== void 0 && Number.isFinite(L) && L >= 0;
        if (!X && z && z.yogaNode && N) E = new dNA({
            width: Math.floor(L),
            height: Math.floor($),
            ink2: !1,
            stylePool: Q
        }), Al1(z, E, {
            skipStaticElements: !1,
            prevScreen: void 0,
            ink2: !1
        });
        let {
            output: M,
            height: R,
            screen: j
        } = D.get();
        if (F) B = lIB(A);
        return {
            output: M,
            outputHeight: R,
            staticOutput: E ? `${E.get().output}
` : "",
            rows: Y,
            columns: Z,
            cursorVisible: !J || M === "",
            screen: j,
            viewport: {
                width: Z,
                height: Y
            },
            cursor: {
                x: 0,
                y: j.height,
                visible: !0
            },
            progress: B
        }
    }
}

