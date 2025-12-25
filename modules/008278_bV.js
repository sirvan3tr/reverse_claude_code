function bV(A) {
    n("tengu_unary_event", {
        event: A.event,
        completion_type: A.completion_type,
        language_name: A.metadata.language_name,
        message_id: A.metadata.message_id,
        platform: A.metadata.platform,
        ...A.metadata.hasFeedback !== void 0 && {
            hasFeedback: A.metadata.hasFeedback
        }
    })
}
