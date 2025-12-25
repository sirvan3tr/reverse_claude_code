function PX1(A, Q, B, G) {
    return {
        filePath: A,
        edits: [{
            old_string: Q,
            new_string: B,
            replace_all: G
        }],
        editMode: "single"
    }
}
