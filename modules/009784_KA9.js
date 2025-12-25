var KA9 = O(() => {
    o2();
    c1();
    WL();
    _k();
    KV1 = l(JA(), 1), a07 = m.object({
        method: m.literal("notifications/message"),
        params: m.object({
            prompt: m.string(),
            image: m.object({
                type: m.literal("base64"),
                media_type: m.enum(["image/jpeg", "image/png", "image/gif", "image/webp"]),
                data: m.string()
            }).optional(),
            tabId: m.number().optional()
        })
    })
});

