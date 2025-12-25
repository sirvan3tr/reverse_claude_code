function ec1(A, Q, {
    offsetX: B = 0,
    offsetY: G = 0,
    skipStaticElements: Z,
    prevScreen: Y,
    ink2: J
}) {
    if (Z && A.internal_static) return;
    let {
        yogaNode: X
    } = A;
    if (X) {
        if (X.getDisplay() === ej.None) return;
        let I = B + X.getComputedLeft(),
            W = G + X.getComputedTop(),
            K = X.getComputedWidth(),
            V = X.getComputedHeight(),
            H = NIB.get(A);
        if (J && !A.dirty && H && H.x === I && H.y === W && H.width === K && H.height === V && Y) {
            Q.blit(Y, {
                x: Math.floor(I),
                y: Math.floor(W),
                width: Math.floor(K),
                height: Math.floor(V)
            });
            return
        }
        if (J && H && A.dirty) {
            let D = Math.floor(H.x),
                F = Math.floor(H.y),
                E = Math.floor(H.x + H.width),
                z = Math.floor(H.y + H.height),
                $ = Math.floor(I),
                L = Math.floor(W),
                N = Math.floor(I + K),
                M = Math.floor(W + V);
            if (D === $ && F === L) {
                if (E > N) Q.clear({
                    x: N,
                    y: F,
                    width: E - N,
                    height: Math.floor(H.height)
                });
                if (z > M) Q.clear({
                    x: D,
                    y: M,
                    width: Math.floor(H.width),
                    height: z - M
                })
            }
        }
        if (A.nodeName === "ink-text") {
            let D = EtA(A),
                F = D.map((E) => E.text).join("");
            if (F.length > 0) {
                let E = DIB(X),
                    z = A.style.textWrap ?? "wrap",
                    $ = BYA(F) > E,
                    L;
                if ($ && D.length === 1) {
                    let N = D[0];
                    L = Zv(F, E, z).split(`
`).map((R) => {
                        let j = fNA(R, N.styles);
                        if (N.hyperlink) j = tc1(j, N.hyperlink);
                        return j
                    }).join(`
`)
                } else if ($) {
                    L = D.map((M) => {
                        let R = fNA(M.text, M.styles);
                        if (M.hyperlink) R = tc1(R, M.hyperlink);
                        return R
                    }).join(""), L = Zv(L, E, z);
                    let N = as8(D);
                    if (os8(N)) L = L.split(`
`).map((M) => fNA(M, N)).join(`
`)
                } else L = D.map((N) => {
                    let M = fNA(N.text, N.styles);
                    if (N.hyperlink) M = tc1(M, N.hyperlink);
                    return M
                }).join("");
                L = rs8(A, L), Q.write(I, W, L)
            }
        } else if (A.nodeName === "ink-box") {
            let D = A.style.overflowX === "hidden" || A.style.overflow === "hidden",
                F = A.style.overflowY === "hidden" || A.style.overflow === "hidden",
                E = D || F;
            if (E) {
                let z = D ? I + X.getComputedBorder(M3.Left) : void 0,
                    $ = D ? I + X.getComputedWidth() - X.getComputedBorder(M3.Right) : void 0,
                    L = F ? W + X.getComputedBorder(M3.Top) : void 0,
                    N = F ? W + X.getComputedHeight() - X.getComputedBorder(M3.Bottom) : void 0;
                Q.clip({
                    x1: z,
                    x2: $,
                    y1: L,
                    y2: N
                })
            }
            for (let z of A.childNodes) ec1(z, Q, {
                offsetX: I,
                offsetY: W,
                skipStaticElements: Z,
                prevScreen: Y,
                ink2: J
            });
            if (E) Q.unclip();
            wIB(I, W, A, Q)
        } else if (A.nodeName === "ink-root")
            for (let D of A.childNodes) ec1(D, Q, {
                offsetX: I,
                offsetY: W,
                skipStaticElements: Z,
                prevScreen: Y,
                ink2: J
            });
        NIB.set(A, {
            x: I,
            y: W,
            width: K,
            height: V
        }), A.dirty = !1
    }
}
