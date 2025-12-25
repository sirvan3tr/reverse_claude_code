async function CU3(A) {
    let {
        scopes: Q,
        getAccessToken: B,
        request: G
    } = A, Z = {
        abortSignal: G.abortSignal,
        tracingOptions: G.tracingOptions,
        enableCae: !0
    }, Y = await B(Q, Z);
    if (Y) A.request.headers.set("Authorization", `Bearer ${Y.token}`)
}

