function VSA({
    filePath: A,
    fileContents: Q,
    edits: B
}) {
    let G = Q,
        Z = [];
    if (!Q && B.length === 1 && B[0] && B[0].old_string === "" && B[0].new_string === "") return {
        patch: oN({
            filePath: A,
            fileContents: Q,
            edits: [{
                old_string: Q,
                new_string: G,
                replace_all: !1
            }]
        }),
        updatedFile: ""
    };
    for (let J of B) {
        let X = J.old_string.replace(/\n+$/, "");
        for (let W of Z)
            if (X !== "" && W.includes(X)) throw Error("Cannot edit file: old_string is a substring of a new_string from a previous edit.");
        let I = G;
        if (G = J.old_string === "" ? J.new_string : lY2(G, J.old_string, J.new_string, J.replace_all), G === I) throw Error("String not found in file. Failed to apply edit.");
        Z.push(J.new_string)
    }
    if (G === Q) throw Error("Original and edited file match exactly. Failed to apply edit.");
    return {
        patch: oN({
            filePath: A,
            fileContents: Q,
            edits: [{
                old_string: Q,
                new_string: G,
                replace_all: !1
            }]
        }),
        updatedFile: G
    }
}

