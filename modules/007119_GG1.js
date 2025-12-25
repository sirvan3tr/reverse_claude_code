function GG1({
    filePath: A,
    fileContents: Q,
    oldString: B,
    newString: G,
    replaceAll: Z = !1
}) {
    return VSA({
        filePath: A,
        fileContents: Q,
        edits: [{
            old_string: B,
            new_string: G,
            replace_all: Z
        }]
    })
}

