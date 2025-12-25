async function mBA(A, Q) {
    await ns3();
    let B = Array.isArray(A),
        G = B ? "json" : "txt",
        Z = L50(e81(), `${Q}.${G}`),
        Y = B ? JSON.stringify(A, null, 2) : A;
    try {
        await ls3(Z, Y, "utf-8")
    } catch (I) {
        let W = I instanceof Error ? I : Error(String(I));
        return t(W), {
            error: ss3(W)
        }
    }
    let {
        preview: J,
        hasMore: X
    } = rs3(Y, M12);
    return k(`Persisted tool result to ${Z} (${HI(Y.length)})`), {
        filepath: Z,
        originalSize: Y.length,
        isJson: B,
        preview: J,
        hasMore: X
    }
}

