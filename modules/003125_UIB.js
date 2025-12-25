var UIB, is8, ns8 = (A, Q, B, G) => {
        if (B.style.borderStyle) {
            let Z = Math.floor(B.yogaNode.getComputedWidth()),
                Y = Math.floor(B.yogaNode.getComputedHeight()),
                J = typeof B.style.borderStyle === "string" ? is8[B.style.borderStyle] ?? UIB.default[B.style.borderStyle] : B.style.borderStyle,
                X = B.style.borderTopColor ?? B.style.borderColor,
                I = B.style.borderBottomColor ?? B.style.borderColor,
                W = B.style.borderLeftColor ?? B.style.borderColor,
                K = B.style.borderRightColor ?? B.style.borderColor,
                V = B.style.borderTopDimColor ?? B.style.borderDimColor,
                H = B.style.borderBottomDimColor ?? B.style.borderDimColor,
                D = B.style.borderLeftDimColor ?? B.style.borderDimColor,
                F = B.style.borderRightDimColor ?? B.style.borderDimColor,
                E = B.style.borderTop !== !1,
                z = B.style.borderBottom !== !1,
                $ = B.style.borderLeft !== !1,
                L = B.style.borderRight !== !1,
                N = Math.max(0, Z - ($ ? 1 : 0) - (L ? 1 : 0)),
                M = E ? ($ ? J.topLeft : "") + J.top.repeat(N) + (L ? J.topRight : "") : "";
            if (E && B.style.borderText?.position === "top") {
                let s = B.style.borderText;
                M = $IB(M, s.content, s.align, s.offset, J.top)
            }
            let R = E ? Iv(M, X) : void 0;
            if (E && V) R = V1.dim(R);
            let j = Y;
            if (E) j -= 1;
            if (z) j -= 1;
            j = Math.max(0, j);
            let P = (Iv(J.left, W) + `
`).repeat(j);
            if (D) P = V1.dim(P);
            let b = (Iv(J.right, K) + `
`).repeat(j);
            if (F) b = V1.dim(b);
            let S = z ? ($ ? J.bottomLeft : "") + J.bottom.repeat(N) + (L ? J.bottomRight : "") : "";
            if (z && B.style.borderText?.position === "bottom") {
                let s = B.style.borderText;
                S = $IB(S, s.content, s.align, s.offset, J.bottom)
            }
            let u = z ? Iv(S, I) : void 0;
            if (z && H) u = V1.dim(u);
            let g = E ? 1 : 0;
            if (R) G.write(A, Q, R);
            if ($) G.write(A, Q + g, P);
            if (L) G.write(A + Z - 1, Q + g, b);
            if (u) G.write(A, Q + Y - 1, u)
        }
    },
    wIB;
