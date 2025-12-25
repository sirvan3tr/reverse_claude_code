function kr(A, {
    assistantMessage: {
        message: {
            id: Q
        }
    }
}, B, G) {
    bV({
        completion_type: A,
        event: B,
        metadata: {
            language_name: "none",
            message_id: Q,
            platform: DQ.platform,
            hasFeedback: G ?? !1
        }
    })
}
