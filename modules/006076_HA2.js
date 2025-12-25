async function HA2(A) {
    let Q = A instanceof Response ? A.status : void 0,
        B = A instanceof Response ? await A.text() : A;
    try {
        let G = E81.parse(JSON.parse(B)),
            {
                error: Z,
                error_description: Y,
                error_uri: J
            } = G;
        return new(WA2[Z] || Pa)(Y || "", J)
    } catch (G) {
        let Z = `${Q?`HTTP ${Q}: `:""}Invalid OAuth error response: ${G}. Raw body: ${B}`;
        return new Pa(Z)
    }
}
