function qK7(A, Q, B, G) {
    if (A.mode === "bypassPermissions" && HbA()) return G.enqueue({
        type: "control_response",
        response: {
            subtype: "error",
            request_id: Q,
            error: "Cannot set permission mode to bypassPermissions because it is disabled by settings or configuration"
        }
    }), B;
    return G.enqueue({
        type: "control_response",
        response: {
            subtype: "success",
            request_id: Q,
            response: {
                mode: A.mode
            }
        }
    }), rp(B.mode, A.mode), {
        ...B,
        mode: A.mode
    }
}
