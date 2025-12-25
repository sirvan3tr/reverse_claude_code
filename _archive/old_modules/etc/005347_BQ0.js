async function BQ0(A, Q = QQ0, B = A.split(".").pop()?.toLowerCase() || "png") {
    let G = await CP3(A, B);
    if (Math.ceil(G.file.base64.length * 0.125) > Q) return await zP3(A, Q);
    return G
}
