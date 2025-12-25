var cD9 = O(() => {
    o2();
    N0();
    F8();
    EK7 = m.object({
        method: m.literal("log_event"),
        params: m.object({
            eventName: m.string(),
            eventData: m.object({}).passthrough()
        })
    })
});
