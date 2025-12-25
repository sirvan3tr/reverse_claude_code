function JsA() {
    if (x4() !== "firstParty") return;
    let {
        source: Q
    } = Ei(), B = {};
    if (zB()) B.subscription = vm1();
    else B.tokenSource = Q;
    let {
        key: G,
        source: Z
    } = nE();
    if (G) B.apiKeySource = Z;
    if (Q === "claude.ai" || Z === "/login managed key") {
        let J = Y3()?.organizationName;
        if (J) B.organization = J
    }
    let Y = Y3()?.emailAddress;
    if ((Q === "claude.ai" || Z === "/login managed key") && Y) B.email = Y;
    return B
}
