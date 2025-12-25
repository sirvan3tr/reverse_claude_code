var we2 = O(() => {
    o2();
    PX();
    c1();
    mkA = l(JA(), 1), V07 = m.object({
        method: m.literal("selection_changed"),
        params: m.object({
            selection: m.object({
                start: m.object({
                    line: m.number(),
                    character: m.number()
                }),
                end: m.object({
                    line: m.number(),
                    character: m.number()
                })
            }).nullable().optional(),
            text: m.string().optional(),
            filePath: m.string().optional()
        })
    })
});
