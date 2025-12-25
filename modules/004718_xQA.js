function xQA(A, Q, B = !0, G = Qz) {
    if (B && !G.includes("openid") && !Q.includes("openid")) G.push("openid");
    let Z = B ? [...Q || [], ...G] : Q || [],
        Y = new zI(Z);
    A.set(se1, Y.printScopes())
}

