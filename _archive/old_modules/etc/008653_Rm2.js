var Rm2 = U((mnZ, Mm2) => {
    Mm2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.schemaPath + Q.util.getProperty(B),
            W = Q.errSchemaPath + "/" + B,
            K = !Q.opts.allErrors,
            V = "data" + (J || ""),
            H = "errs__" + Y,
            D = Q.util.copy(Q),
            F = "";
        D.level++;
        var E = "valid" + D.level;
        if (Z += "var " + H + " = errors;", Q.opts.strictKeywords ? typeof X == "object" && Object.keys(X).length > 0 || X === !1 : Q.util.schemaHasRules(X, Q.RULES.all)) {
            D.schema = X, D.schemaPath = I, D.errSchemaPath = W;
            var z = "key" + Y,
                $ = "idx" + Y,
                L = "i" + Y,
                N = "' + " + z + " + '",
                M = D.dataLevel = Q.dataLevel + 1,
                R = "data" + M,
                j = "dataProperties" + Y,
                P = Q.opts.ownProperties,
                b = Q.baseId;
            if (P) Z += " var " + j + " = undefined; ";
            if (P) Z += " " + j + " = " + j + " || Object.keys(" + V + "); for (var " + $ + "=0; " + $ + "<" + j + ".length; " + $ + "++) { var " + z + " = " + j + "[" + $ + "]; ";
            else Z += " for (var " + z + " in " + V + ") { ";
            Z += " var startErrs" + Y + " = errors; ";
            var S = z,
                u = Q.compositeRule;
            Q.compositeRule = D.compositeRule = !0;
            var g = Q.validate(D);
            if (D.baseId = b, Q.util.varOccurences(g, R) < 2) Z += " " + Q.util.varReplace(g, R, S) + " ";
            else Z += " var " + R + " = " + S + "; " + g + " ";
            if (Q.compositeRule = D.compositeRule = u, Z += " if (!" + E + ") { for (var " + L + "=startErrs" + Y + "; " + L + "<errors; " + L + "++) { vErrors[" + L + "].propertyName = " + z + "; }   var err =   ", Q.createErrors !== !1) {
                if (Z += " { keyword: 'propertyNames' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { propertyName: '" + N + "' } ", Q.opts.messages !== !1) Z += " , message: 'property name \\'" + N + "\\' is invalid' ";
                if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                Z += " } "
            } else Z += " {} ";
            if (Z += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ", !Q.compositeRule && K)
                if (Q.async) Z += " throw new ValidationError(vErrors); ";
                else Z += " validate.errors = vErrors; return false; ";
            if (K) Z += " break; ";
            Z += " } }"
        }
        if (K) Z += " " + F + " if (" + H + " == errors) {";
        return Z
    }
});
