async function VH0(A, Q = sL) {
    let {
        message: B,
        title: G,
        notificationType: Z
    } = A, Y = {
        ...aF(void 0),
        hook_event_name: "Notification",
        message: B,
        title: G,
        notification_type: Z
    };
    await NM0({
        hookInput: Y,
        timeoutMs: Q,
        matchQuery: Z
    })
}
