var xtB = U((StB) => {
    Object.defineProperty(StB, "__esModule", {
        value: !0
    });
    var wa3 = K30(),
        qa3 = {
            keyword: "prefixItems",
            type: "array",
            schemaType: ["array"],
            before: "uniqueItems",
            code: (A) => (0, wa3.validateTuple)(A, "items")
        };
    StB.default = qa3
});
