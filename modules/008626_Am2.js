var Am2 = U((RnZ, eu2) => {
    eu2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.schemaPath + Q.util.getProperty(B),
            W = Q.errSchemaPath + "/" + B,
            K = !Q.opts.allErrors,
            V = "data" + (J || ""),
            H = "valid" + Y,
            D = "errs__" + Y,
            F = Q.util.copy(Q),
            E = "";
        F.level++;
        var z = "valid" + F.level,
            $ = "i" + Y,
            L = F.dataLevel = Q.dataLevel + 1,
            N = "data" + L,
            M = Q.baseId,
            R = Q.opts.strictKeywords ? typeof X == "object" && Object.keys(X).length > 0 || X === !1 : Q.util.schemaHasRules(X, Q.RULES.all);
        if (Z += "var " + D + " = errors;var " + H + ";", R) {
            var j = Q.compositeRule;
            Q.compositeRule = F.compositeRule = !0, F.schema = X, F.schemaPath = I, F.errSchemaPath = W, Z += " var " + z + " = false; for (var " + $ + " = 0; " + $ + " < " + V + ".length; " + $ + "++) { ", F.errorPath = Q.util.getPathExpr(Q.errorPath, $, Q.opts.jsonPointers, !0);
            var P = V + "[" + $ + "]";
            F.dataPathArr[L] = $;
            var b = Q.validate(F);
            if (F.baseId = M, Q.util.varOccurences(b, N) < 2) Z += " " + Q.util.varReplace(b, N, P) + " ";
            else Z += " var " + N + " = " + P + "; " + b + " ";
            Z += " if (" + z + ") break; }  ", Q.compositeRule = F.compositeRule = j, Z += " " + E + " if (!" + z + ") {"
        } else Z += " if (" + V + ".length == 0) {";
        var S = S || [];
        if (S.push(Z), Z = "", Q.createErrors !== !1) {
            if (Z += " { keyword: 'contains' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: {} ", Q.opts.messages !== !1) Z += " , message: 'should contain a valid item' ";
            if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
            Z += " } "
        } else Z += " {} ";
        var u = Z;
        if (Z = S.pop(), !Q.compositeRule && K)
            if (Q.async) Z += " throw new ValidationError([" + u + "]); ";
            else Z += " validate.errors = [" + u + "]; return false; ";
        else Z += " var err = " + u + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (Z += " } else { ", R) Z += "  errors = " + D + "; if (vErrors !== null) { if (" + D + ") vErrors.length = " + D + "; else vErrors = null; } ";
        if (Q.opts.allErrors) Z += " } ";
        return Z
    }
});
