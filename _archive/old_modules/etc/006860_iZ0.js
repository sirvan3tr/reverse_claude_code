var iZ0 = O(() => {
    o2();
    a52 = m.strictObject({
        file_path: m.string().describe("The absolute path to the file to modify"),
        old_string: m.string().describe("The text to replace"),
        new_string: m.string().describe("The text to replace it with (must be different from old_string)"),
        replace_all: m.boolean().default(!1).optional().describe("Replace all occurences of old_string (default false)")
    }), lZ0 = m.object({
        oldStart: m.number(),
        oldLines: m.number(),
        newStart: m.number(),
        newLines: m.number(),
        lines: m.array(m.string())
    }), o52 = m.object({
        filePath: m.string().describe("The file path that was edited"),
        oldString: m.string().describe("The original string that was replaced"),
        newString: m.string().describe("The new string that replaced it"),
        originalFile: m.string().describe("The original file contents before editing"),
        structuredPatch: m.array(lZ0).describe("Diff patch showing the changes"),
        userModified: m.boolean().describe("Whether the user modified the proposed changes"),
        replaceAll: m.boolean().describe("Whether all occurrences were replaced")
    })
});
