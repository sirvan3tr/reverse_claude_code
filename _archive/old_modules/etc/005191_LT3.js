async function LT3(A) {
    let Q = /{[^{}]*}/g,
        B = A.match(Q),
        G = A;
    if (B) try {
        for (let Z of B) try {
            let Y = JSON.parse(Z);
            if (Y === null || Y === void 0 ? void 0 : Y.Token) {
                if (G = G.replace(Z, ""), G) Su.getToken.warning(G);
                return Y
            }
        } catch (Y) {
            continue
        }
    } catch (Z) {
        throw Error(`Unable to parse the output of PowerShell. Received output: ${A}`)
    }
    throw Error(`No access token found in the output. Received output: ${A}`)
}
