async function* FHA(A, Q, B, G, Z, Y) {
    let J = await Nx5(A, Q, B, G, Z, Y);
    if (J.length === 0) return;
    n("tengu_attachments", {
        attachment_types: J.map((X) => X.type)
    });
    for (let X of J) yield Q4(X)
}
