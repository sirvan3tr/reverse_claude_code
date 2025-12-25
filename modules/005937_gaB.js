var gaB = U((haB) => {
    Object.defineProperty(haB, "__esModule", {
        value: !0
    });
    var wm3 = PjA(),
        baB = $R(),
        w80 = C7(),
        faB = U80(),
        qm3 = {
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
                if (Y.opts.removeAdditional === "all" && G.additionalProperties === void 0) faB.default.code(new wm3.KeywordCxt(Y, faB.default, "additionalProperties"));
                let J = (0, baB.allSchemaProperties)(B);
                for (let V of J) Y.definedProperties.add(V);
                if (Y.opts.unevaluated && J.length && Y.props !== !0) Y.props = w80.mergeEvaluated.props(Q, (0, w80.toHash)(J), Y.props);
                let X = J.filter((V) => !(0, w80.alwaysValidSchema)(Y, B[V]));
                if (X.length === 0) return;
                let I = Q.name("valid");
                for (let V of X) {
                    if (W(V)) K(V);
                    else {
                        if (Q.if((0, baB.propertyInData)(Q, Z, V, Y.opts.ownProperties)), K(V), !Y.allErrors) Q.else().var(I, !0);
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
    haB.default = qm3
});
