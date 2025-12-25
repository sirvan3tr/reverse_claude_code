async function Ns3(A, Q) {
    let B;
    for (let G = 0; G <= I50; G++) try {
        return await SQ.get(A, Q)
    } catch (Z) {
        if (B = Z, !qs3(Z)) throw Z;
        if (G >= I50) throw k(`Teleport request failed after ${G+1} attempts: ${Z instanceof Error?Z.message:String(Z)}`), Z;
        let Y = nA2[G] ?? 2000;
        k(`Teleport request failed (attempt ${G+1}/${I50+1}), retrying in ${Y}ms: ${Z instanceof Error?Z.message:String(Z)}`), await new Promise((J) => setTimeout(J, Y))
    }
    throw B
}
