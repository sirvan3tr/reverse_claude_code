function rs3(A, Q) {
    if (A.length <= Q) return {
        preview: A,
        hasMore: !1
    };
    let G = A.slice(0, Q).lastIndexOf(`
`),
        Z = G > Q * 0.5 ? G : Q;
    return {
        preview: A.slice(0, Z),
        hasMore: !0
    }
}

