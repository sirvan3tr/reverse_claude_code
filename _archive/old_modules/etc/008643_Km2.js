var Km2 = U((SnZ, Wm2) => {
    Wm2.exports = function(Q, B, G) {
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
            M = Q.baseId;
        if (Z += "var " + D + " = errors;var " + H + ";", Array.isArray(X)) {
            var R = Q.schema.additionalItems;
            if (R === !1) {
                Z += " " + H + " = " + V + ".length <= " + X.length + "; ";
                var j = W;
                W = Q.errSchemaPath + "/additionalItems", Z += "  if (!" + H + ") {   ";
                var P = P || [];
                if (P.push(Z), Z = "", Q.createErrors !== !1) {
                    if (Z += " { keyword: 'additionalItems' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { limit: " + X.length + " } ", Q.opts.messages !== !1) Z += " , message: 'should NOT have more than " + X.length + " items' ";
                    if (Q.opts.verbose) Z += " , schema: false , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                    Z += " } "
                } else Z += " {} ";
                var b = Z;
                if (Z = P.pop(), !Q.compositeRule && K)
                    if (Q.async) Z += " throw new ValidationError([" + b + "]); ";
                    else Z += " validate.errors = [" + b + "]; return false; ";
                else Z += " var err = " + b + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                if (Z += " } ", W = j, K) E += "}", Z += " else { "
            }
            var S = X;
            if (S) {
                var u, g = -1,
                    s = S.length - 1;
                while (g < s)
                    if (u = S[g += 1], Q.opts.strictKeywords ? typeof u == "object" && Object.keys(u).length > 0 || u === !1 : Q.util.schemaHasRules(u, Q.RULES.all)) {
                        Z += " " + z + " = true; if (" + V + ".length > " + g + ") { ";
                        var c = V + "[" + g + "]";
                        F.schema = u, F.schemaPath = I + "[" + g + "]", F.errSchemaPath = W + "/" + g, F.errorPath = Q.util.getPathExpr(Q.errorPath, g, Q.opts.jsonPointers, !0), F.dataPathArr[L] = g;
                        var v = Q.validate(F);
                        if (F.baseId = M, Q.util.varOccurences(v, N) < 2) Z += " " + Q.util.varReplace(v, N, c) + " ";
                        else Z += " var " + N + " = " + c + "; " + v + " ";
                        if (Z += " }  ", K) Z += " if (" + z + ") { ", E += "}"
                    }
            }
            if (typeof R == "object" && (Q.opts.strictKeywords ? typeof R == "object" && Object.keys(R).length > 0 || R === !1 : Q.util.schemaHasRules(R, Q.RULES.all))) {
                F.schema = R, F.schemaPath = Q.schemaPath + ".additionalItems", F.errSchemaPath = Q.errSchemaPath + "/additionalItems", Z += " " + z + " = true; if (" + V + ".length > " + X.length + ") {  for (var " + $ + " = " + X.length + "; " + $ + " < " + V + ".length; " + $ + "++) { ", F.errorPath = Q.util.getPathExpr(Q.errorPath, $, Q.opts.jsonPointers, !0);
                var c = V + "[" + $ + "]";
                F.dataPathArr[L] = $;
                var v = Q.validate(F);
                if (F.baseId = M, Q.util.varOccurences(v, N) < 2) Z += " " + Q.util.varReplace(v, N, c) + " ";
                else Z += " var " + N + " = " + c + "; " + v + " ";
                if (K) Z += " if (!" + z + ") break; ";
                if (Z += " } }  ", K) Z += " if (" + z + ") { ", E += "}"
            }
        } else if (Q.opts.strictKeywords ? typeof X == "object" && Object.keys(X).length > 0 || X === !1 : Q.util.schemaHasRules(X, Q.RULES.all)) {
            F.schema = X, F.schemaPath = I, F.errSchemaPath = W, Z += "  for (var " + $ + " = 0; " + $ + " < " + V + ".length; " + $ + "++) { ", F.errorPath = Q.util.getPathExpr(Q.errorPath, $, Q.opts.jsonPointers, !0);
            var c = V + "[" + $ + "]";
            F.dataPathArr[L] = $;
            var v = Q.validate(F);
            if (F.baseId = M, Q.util.varOccurences(v, N) < 2) Z += " " + Q.util.varReplace(v, N, c) + " ";
            else Z += " var " + N + " = " + c + "; " + v + " ";
            if (K) Z += " if (!" + z + ") break; ";
            Z += " }"
        }
        if (K) Z += " " + E + " if (" + D + " == errors) {";
        return Z
    }
});
