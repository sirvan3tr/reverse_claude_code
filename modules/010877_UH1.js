function UH1(A, Q) {
    switch (A.client.type) {
        case "connected":
            return {
                message: `Reconnected to ${Q}.`, success: !0
            };
        case "needs-auth":
            return {
                message: `${Q} requires authentication. Use the 'Authenticate' option.`, success: !1
            };
        case "failed":
            return {
                message: `Failed to reconnect to ${Q}.`, success: !1
            };
        default:
            return {
                message: `Unknown result when reconnecting to ${Q}.`, success: !1
            }
    }
}

