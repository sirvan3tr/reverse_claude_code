function mvB(A, Q) {
    let B, G = A.canonicalAuthority;
    if (G) {
        let Z = new B8(G).getUrlComponents().HostNameAndPort;
        B = gvB(Z, A.cloudDiscoveryMetadata?.metadata, uC.CONFIG, Q) || gvB(Z, ge1.metadata, uC.HARDCODED_VALUES, Q) || A.knownAuthorities
    }
    return B || []
}

