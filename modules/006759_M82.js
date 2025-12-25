function M82(A) {
    return {
        userFacingName(Q) {
            return `Claude in Chrome[${A}]`
        },
        renderToolUseMessage(Q) {
            return D85(Q, A)
        },
        renderToolUseTag(Q) {
            return F85(Q)
        },
        renderToolResultMessage(Q, B, {
            verbose: G
        }) {
            if (!z85(Q)) return null;
            return E85(Q, A, G)
        }
    }
}

