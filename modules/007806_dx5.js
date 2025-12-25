function dx5(A) {
    let Q = /(^|\s)@(agent-[\w:.@-]+)/g,
        B = A.match(Q) || [];
    return [...new Set(B.map((G) => G.slice(G.indexOf("@") + 1)))]
}

