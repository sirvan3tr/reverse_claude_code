var wR0 = O(() => {
    o2();
    UM0();
    hH();
    jLJ = d2.object({
        tool_name: d2.string().describe("The name of the tool requesting permission"),
        input: d2.record(d2.unknown()).describe("The input for the tool"),
        tool_use_id: d2.string().optional().describe("The unique tool use request ID")
    }), YK7 = d2.object({
        behavior: d2.literal("allow"),
        updatedInput: d2.record(d2.unknown()),
        updatedPermissions: d2.array(VD1).optional(),
        toolUseID: d2.string().optional()
    }), JK7 = d2.object({
        behavior: d2.literal("deny"),
        message: d2.string(),
        interrupt: d2.boolean().optional(),
        toolUseID: d2.string().optional()
    }), tD1 = d2.union([YK7, JK7])
});
