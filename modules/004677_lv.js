function lv(A, Q = !0, B) {
    let G = [];
    return A.forEach((Z, Y) => {
        if (!Q && B && Y in B) G.push(`${Y}=${Z}`);
        else G.push(`${Y}=${encodeURIComponent(Z)}`)
    }), G.join("&")
}

