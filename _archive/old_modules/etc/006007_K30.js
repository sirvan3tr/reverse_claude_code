var K30 = U((TtB) => {
    Object.defineProperty(TtB, "__esModule", {
        value: !0
    });
    TtB.validateTuple = void 0;
    var _tB = m8(),
        r61 = $7(),
        Ca3 = wR(),
        $a3 = {
            keyword: "items",
            type: "array",
            schemaType: ["object", "array", "boolean"],
            before: "uniqueItems",
            code(A) {
                let {
                    schema: Q,
                    it: B
                } = A;
                if (Array.isArray(Q)) return jtB(A, "additionalItems", Q);
                if (B.items = !0, (0, r61.alwaysValidSchema)(B, Q)) return;
                A.ok((0, Ca3.validateArray)(A))
            }
        };

    function jtB(A, Q, B = A.schema) {
        let {
            gen: G,
            parentSchema: Z,
            data: Y,
            keyword: J,
            it: X
        } = A;
        if (K(Z), X.opts.unevaluated && B.length && X.items !== !0) X.items = r61.mergeEvaluated.items(G, B.length, X.items);
        let I = G.name("valid"),
            W = G.const("len", _tB._`${Y}.length`);
        B.forEach((V, H) => {
            if ((0, r61.alwaysValidSchema)(X, V)) return;
            G.if(_tB._`${W} > ${H}`, () => A.subschema({
                keyword: J,
                schemaProp: H,
                dataProp: H
            }, I)), A.ok(I)
        });

        function K(V) {
            let {
                opts: H,
                errSchemaPath: D
            } = X, F = B.length, E = F === V.minItems && (F === V.maxItems || V[Q] === !1);
            if (H.strictTuples && !E) {
                let z = `"${J}" is ${F}-tuple, but minItems or maxItems/${Q} are not specified or different at path "${D}"`;
                (0, r61.checkStrictMode)(X, z, H.strictTuples)
            }
        }
    }
    TtB.validateTuple = jtB;
    TtB.default = $a3
});
