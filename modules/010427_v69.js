var v69 = O(() => {
    bA();
    o2();
    x27 = l(JA(), 1), zkY = m.strictObject({
        sizeKB: m.number().min(1).max(1e4).describe("Size of output to generate in kilobytes")
    }), CkY = m.object({
        generatedSizeBytes: m.number().describe("Actual size of generated content"),
        message: m.string().describe("Status message")
    })
});

