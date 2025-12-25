function PbB(A) {
    let Q = A.credentialType === wG.REFRESH_TOKEN && A.familyId || A.clientId,
        B = A.tokenType && A.tokenType.toLowerCase() !== a3.BEARER.toLowerCase() ? A.tokenType.toLowerCase() : "";
    return [A.homeAccountId, A.environment, A.credentialType, Q, A.realm || "", A.target || "", A.requestedClaimsHash || "", B].join(Q10.KEY_SEPARATOR).toLowerCase()
}

