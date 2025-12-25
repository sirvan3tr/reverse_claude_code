var ZoB = U((GoB) => {
    Object.defineProperty(GoB, "__esModule", {
        value: !0
    });
    var mm3 = C7(),
        dm3 = {
            keyword: ["then", "else"],
            schemaType: ["object", "boolean"],
            code({
                keyword: A,
                parentSchema: Q,
                it: B
            }) {
                if (Q.if === void 0)(0, mm3.checkStrictMode)(B, `"${A}" without "if" is ignored`)
            }
        };
    GoB.default = dm3
});
