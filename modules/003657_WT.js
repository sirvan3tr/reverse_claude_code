function WT(A) {
    let Q = process.cwd(),
        B = A;
    if (A === "~") B = si1();
    else if (A.startsWith("~/")) B = si1() + A.slice(1);
    else if (A.startsWith("./") || A.startsWith("../")) B = Uv.resolve(Q, A);
    else if (!Uv.isAbsolute(A)) B = Uv.resolve(Q, A);
    if (IT(B)) {
        let G = B.split(/[*?[\]]/)[0];
        if (G && G !== "/") {
            let Z = G.endsWith("/") ? G.slice(0, -1) : Uv.dirname(G);
            try {
                let Y = ti1.realpathSync(Z),
                    J = B.slice(Z.length);
                return Y + J
            } catch {}
        }
        return B
    }
    try {
        B = ti1.realpathSync(B)
    } catch {}
    return B
}

