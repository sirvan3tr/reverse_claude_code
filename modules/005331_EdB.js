async function EdB(A, Q, {
    maxSizeBytes: B = K_A,
    maxTokens: G = QQ0
}) {
    if (!V91.has(Q) && A.length > B) throw Error(AQ0(A.length, B));
    let Z = iG(A);
    if (!Z || Z <= G / 4) return;
    let Y = await mmB(A);
    if (Y && Y > G) throw new D91(Y, G)
}

