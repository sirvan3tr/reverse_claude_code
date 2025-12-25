var an1 = O(() => {
    o2();
    P63 = m.enum(["pending", "in_progress", "completed"]), S63 = m.object({
        content: m.string().min(1, "Content cannot be empty"),
        status: P63,
        activeForm: m.string().min(1, "Active form cannot be empty")
    }), zJA = m.array(S63)
});

