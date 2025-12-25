async function B12(A, Q, B) {
    let G = `${D9().BASE_API_URL}/v1/session_ingress/session/${A}`;
    k(`[session-ingress] Fetching session logs from: ${G}`);
    let Z = {
        ..._V(Q),
        "x-organization-uuid": B
    };
    return await G12(A, G, Z)
}
