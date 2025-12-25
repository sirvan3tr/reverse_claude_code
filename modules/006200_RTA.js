async function RTA(A) {
    let {
        accessToken: Q,
        orgUUID: B
    } = await KP(), G = `${D9().BASE_API_URL}/v1/sessions/${A}`, Z = {
        ..._V(Q),
        "x-organization-uuid": B
    }, Y = await SQ.get(G, {
        headers: Z,
        timeout: 15000,
        validateStatus: (J) => J < 500
    });
    if (Y.status !== 200) {
        let X = Y.data?.error?.message;
        if (Y.status === 404) throw Error(`Session not found: ${A}`);
        if (Y.status === 401) throw Error("Session expired. Please run /login to sign in again.");
        throw Error(X || `Failed to fetch session: ${Y.status} ${Y.statusText}`)
    }
    return Y.data
}

