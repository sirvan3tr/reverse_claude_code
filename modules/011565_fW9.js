function fW9(A, Q, B) {
    if (!A || typeof A !== "string") return !1;
    if (A === "$") return !0;
    if (A.endsWith("$")) {
        if (A.includes("=") && A.endsWith("=$")) return !0;
        let G = 1;
        for (let Z = B + 1; Z < Q.length && G > 0; Z++) {
            if (sV(Q[Z], "(")) G++;
            if (sV(Q[Z], ")") && --G === 0) {
                let Y = Q[Z + 1];
                return !!(Y && typeof Y === "string" && !Y.startsWith(" "))
            }
        }
    }
    return !1
}

