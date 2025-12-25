function $vB(A = {}) {
    let Q = qe1(A !== null && A !== void 0 ? A : {});
    if (A.credentialOptions) Q.addPolicy($MA({
        credential: A.credentialOptions.credential,
        scopes: A.credentialOptions.credentialScopes
    }));
    return Q.addPolicy(zvB(A.serializationOptions), {
        phase: "Serialize"
    }), Q.addPolicy(DvB(A.deserializationOptions), {
        phase: "Deserialize"
    }), Q
}
