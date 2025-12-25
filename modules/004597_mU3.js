function mU3(A) {
    let Q = dU3(A),
        B = A.credential && Q ? {
            credentialScopes: Q,
            credential: A.credential
        } : void 0;
    return $vB(Object.assign(Object.assign({}, A), {
        credentialOptions: B
    }))
}

