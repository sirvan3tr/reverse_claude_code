var stB = U((rtB) => {
    Object.defineProperty(rtB, "__esModule", {
        value: !0
    });
    var la3 = tjA(),
        atB = wR(),
        D30 = $7(),
        otB = H30(),
        ia3 = {
            keyword: "properties",
            type: "object",
            schemaType: "object",
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    parentSchema: G,
                    data: Z,
                    it: Y
                } = A;
                if (Y.opts.removeAdditional === "all" && G.additionalProperties === void 0) otB.default.code(new la3.KeywordCxt(Y, otB.default, "additionalProperties"));
                let J = (0, atB.allSchemaProperties)(B);
                for (let V of J) Y.definedProperties.add(V);
                if (Y.opts.unevaluated && J.length && Y.props !== !0) Y.props = D30.mergeEvaluated.props(Q, (0, D30.toHash)(J), Y.props);
                let X = J.filter((V) => !(0, D30.alwaysValidSchema)(Y, B[V]));
                if (X.length === 0) return;
                let I = Q.name("valid");
                for (let V of X) {
                    if (W(V)) K(V);
                    else {
                        if (Q.if((0, atB.propertyInData)(Q, Z, V, Y.opts.ownProperties)), K(V), !Y.allErrors) Q.else().var(I, !0);
                        Q.endIf()
                    }
                    A.it.definedProperties.add(V), A.ok(I)
                }

                function W(V) {
                    return Y.opts.useDefaults && !Y.compositeRule && B[V].default !== void 0
                }

                function K(V) {
                    A.subschema({
                        keyword: "properties",
                        schemaProp: V,
                        dataProp: V
                    }, I)
                }
            }
        };
    rtB.default = ia3
});
