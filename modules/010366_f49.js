var f49 = O(() => {
    o2();
    b49();
    iyA();
    EB();
    bw();
    N0();
    XvY = m.strictObject({
        message_prefix: m.string().describe("The prefix of the user message to rewind to (searches backwards for first match)"),
        course_correction: m.string().describe("The new instructions to inject after rewinding, explaining what to do differently"),
        restore_code: m.boolean().default(!0).describe("Whether to restore code changes using file history (default: true)")
    }), IvY = m.object({
        target_message_preview: m.string().describe("Preview of the message that was rewound to"),
        course_correction: m.string().describe("The course correction that was injected"),
        code_restored: m.boolean().describe("Whether code was restored")
    })
});

