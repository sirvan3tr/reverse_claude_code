var K49 = O(() => {
    o2();
    aB7 = m.strictObject({
        operation: m.literal("goToDefinition"),
        filePath: m.string().describe("The absolute or relative path to the file"),
        line: m.number().int().positive().describe("The line number (1-based, as shown in editors)"),
        character: m.number().int().positive().describe("The character offset (1-based, as shown in editors)")
    }), oB7 = m.strictObject({
        operation: m.literal("findReferences"),
        filePath: m.string().describe("The absolute or relative path to the file"),
        line: m.number().int().positive().describe("The line number (1-based, as shown in editors)"),
        character: m.number().int().positive().describe("The character offset (1-based, as shown in editors)")
    }), rB7 = m.strictObject({
        operation: m.literal("hover"),
        filePath: m.string().describe("The absolute or relative path to the file"),
        line: m.number().int().positive().describe("The line number (1-based, as shown in editors)"),
        character: m.number().int().positive().describe("The character offset (1-based, as shown in editors)")
    }), sB7 = m.strictObject({
        operation: m.literal("documentSymbol"),
        filePath: m.string().describe("The absolute or relative path to the file"),
        line: m.number().int().positive().describe("The line number (1-based, as shown in editors)"),
        character: m.number().int().positive().describe("The character offset (1-based, as shown in editors)")
    }), tB7 = m.strictObject({
        operation: m.literal("workspaceSymbol"),
        filePath: m.string().describe("The absolute or relative path to the file"),
        line: m.number().int().positive().describe("The line number (1-based, as shown in editors)"),
        character: m.number().int().positive().describe("The character offset (1-based, as shown in editors)")
    }), eB7 = m.strictObject({
        operation: m.literal("goToImplementation"),
        filePath: m.string().describe("The absolute or relative path to the file"),
        line: m.number().int().positive().describe("The line number (1-based, as shown in editors)"),
        character: m.number().int().positive().describe("The character offset (1-based, as shown in editors)")
    }), A27 = m.strictObject({
        operation: m.literal("prepareCallHierarchy"),
        filePath: m.string().describe("The absolute or relative path to the file"),
        line: m.number().int().positive().describe("The line number (1-based, as shown in editors)"),
        character: m.number().int().positive().describe("The character offset (1-based, as shown in editors)")
    }), Q27 = m.strictObject({
        operation: m.literal("incomingCalls"),
        filePath: m.string().describe("The absolute or relative path to the file"),
        line: m.number().int().positive().describe("The line number (1-based, as shown in editors)"),
        character: m.number().int().positive().describe("The character offset (1-based, as shown in editors)")
    }), B27 = m.strictObject({
        operation: m.literal("outgoingCalls"),
        filePath: m.string().describe("The absolute or relative path to the file"),
        line: m.number().int().positive().describe("The line number (1-based, as shown in editors)"),
        character: m.number().int().positive().describe("The character offset (1-based, as shown in editors)")
    }), W49 = m.discriminatedUnion("operation", [aB7, oB7, rB7, sB7, tB7, eB7, A27, Q27, B27])
});
