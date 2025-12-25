function wm5(A) {
    if (A.type === "declaration_command") {
        let G = A.children[0];
        return G && Hm5.has(G.text) ? [G.text] : []
    }
    let Q = [],
        B = !1;
    for (let G of A.children) {
        if (!G || G.type === "variable_assignment") continue;
        if (G.type === "command_name" || !B && G.type === "word") {
            B = !0, Q.push(G.text);
            continue
        }
        if (Dm5.has(G.type)) Q.push(qm5(G.text));
        else if (Fm5.has(G.type)) break
    }
    return Q
}

