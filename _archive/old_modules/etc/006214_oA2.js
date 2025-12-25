async function oA2(A, Q) {
    try {
        let {
            accessToken: B,
            orgUUID: G
        } = await KP(), Z = `${D9().BASE_API_URL}/v1/sessions/${A}/events`, Y = {
            ..._V(B),
            "x-organization-uuid": G
        }, X = {
            events: [{
                uuid: ws3(),
                session_id: A,
                type: "user",
                parent_tool_use_id: null,
                message: {
                    role: "user",
                    content: Q
                }
            }]
        }, I = await SQ.post(Z, X, {
            headers: Y,
            validateStatus: (W) => W < 500
        });
        if (I.status === 200 || I.status === 201) return !0;
        return !1
    } catch {
        return !1
    }
}
