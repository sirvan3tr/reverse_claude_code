function qYA(A, Q, B) {
    let G = new Cl1({
        x: 0,
        y: 0
    }, A.viewport.width);
    return Vt8(G, A, B), [{
        type: "clearTerminal",
        reason: Q
    }, ...G.diff]
}

