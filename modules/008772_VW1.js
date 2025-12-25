function VW1(A) {
    let Q = !1;
    return {
        filtered: A.filter((G) => {
            if (Zp2.test(G)) {
                let Z = G.match(/alias\s+claude\s*=\s*["']([^"']+)["']/);
                if (!Z) Z = G.match(/alias\s+claude\s*=\s*([^#\n]+)/);
                if (Z && Z[1]) {
                    if (Z[1].trim() === ksQ) return Q = !0, !1
                }
            }
            return !0
        }),
        hadAlias: Q
    }
}

