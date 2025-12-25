function gvB(A, Q, B, G) {
    if (G?.trace(`getAliasesFromMetadata called with source: ${B}`), A && Q) {
        let Z = BRA(Q, A);
        if (Z) return G?.trace(`getAliasesFromMetadata: found cloud discovery metadata in ${B}, returning aliases`), Z.aliases;
        else G?.trace(`getAliasesFromMetadata: did not find cloud discovery metadata in ${B}`)
    }
    return null
}

