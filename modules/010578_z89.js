var z89 = O(() => {
    Qq();
    _97 = new Map([
        ["grep", (A, Q, B) => ({
            isError: A >= 2,
            message: A === 1 ? "No matches found" : void 0
        })],
        ["rg", (A, Q, B) => ({
            isError: A >= 2,
            message: A === 1 ? "No matches found" : void 0
        })],
        ["find", (A, Q, B) => ({
            isError: A >= 2,
            message: A === 1 ? "Some directories were inaccessible" : void 0
        })],
        ["diff", (A, Q, B) => ({
            isError: A >= 2,
            message: A === 1 ? "Files differ" : void 0
        })],
        ["test", (A, Q, B) => ({
            isError: A >= 2,
            message: A === 1 ? "Condition is false" : void 0
        })],
        ["[", (A, Q, B) => ({
            isError: A >= 2,
            message: A === 1 ? "Condition is false" : void 0
        })]
    ])
});
