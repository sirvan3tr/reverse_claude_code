function q4(A, Q) {
    let B = Q ?? t1() ?? jA().cwd();
    if (typeof A !== "string") throw TypeError(`Path must be a string, received ${typeof A}`);
    if (typeof B !== "string") throw TypeError(`Base directory must be a string, received ${typeof B}`);
    if (A.includes("\x00") || B.includes("\x00")) throw Error("Path contains null bytes");
    let G = A.trim();
    if (!G) return Eq1(B);
    if (G === "~") return iBQ();
    if (G.startsWith("~/")) return B24(iBQ(), G.slice(2));
    let Z = G;
    if (kQ() === "windows" && G.match(/^\/[a-z]\//i)) try {
        Z = lBQ(G)
    } catch {
        Z = G
    }
    if (Q24(Z)) return Eq1(Z);
    return G24(B, Z)
}

