function lA0(A) {
    let Q = A.cloudDiscoveryMetadata,
        B = void 0;
    if (Q) try {
        B = JSON.parse(Q)
    } catch (G) {
        throw zZ(mn)
    }
    return {
        canonicalAuthority: A.authority ? fB1(A.authority) : void 0,
        knownAuthorities: A.knownAuthorities,
        cloudDiscoveryMetadata: B
    }
}
