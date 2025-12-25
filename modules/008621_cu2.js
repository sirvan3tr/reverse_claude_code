var cu2 = U((qnZ, pu2) => {
    pu2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.errSchemaPath + "/" + B,
            W = !Q.opts.allErrors,
            K = "data" + (J || ""),
            V = "valid" + Y,
            H, D;
        if (X == "#" || X == "#/")
            if (Q.isRoot) H = Q.async, D = "validate";
            else H = Q.root.schema.$async === !0, D = "root.refVal[0]";
        else {
            var F = Q.resolveRef(Q.baseId, X, Q.isRoot);
            if (F === void 0) {
                var E = Q.MissingRefError.message(Q.baseId, X);
                if (Q.opts.missingRefs == "fail") {
                    Q.logger.error(E);
                    var z = z || [];
                    if (z.push(Z), Z = "", Q.createErrors !== !1) {
                        if (Z += " { keyword: '$ref' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(I) + " , params: { ref: '" + Q.util.escapeQuotes(X) + "' } ", Q.opts.messages !== !1) Z += " , message: 'can\\'t resolve reference " + Q.util.escapeQuotes(X) + "' ";
                        if (Q.opts.verbose) Z += " , schema: " + Q.util.toQuotedString(X) + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + K + " ";
                        Z += " } "
                    } else Z += " {} ";
                    var $ = Z;
                    if (Z = z.pop(), !Q.compositeRule && W)
                        if (Q.async) Z += " throw new ValidationError([" + $ + "]); ";
                        else Z += " validate.errors = [" + $ + "]; return false; ";
                    else Z += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                    if (W) Z += " if (false) { "
                } else if (Q.opts.missingRefs == "ignore") {
                    if (Q.logger.warn(E), W) Z += " if (true) { "
                } else throw new Q.MissingRefError(Q.baseId, X, E)
            } else if (F.inline) {
                var L = Q.util.copy(Q);
                L.level++;
                var N = "valid" + L.level;
                L.schema = F.schema, L.schemaPath = "", L.errSchemaPath = X;
                var M = Q.validate(L).replace(/validate\.schema/g, F.code);
                if (Z += " " + M + " ", W) Z += " if (" + N + ") { "
            } else H = F.$async === !0 || Q.async && F.$async !== !1, D = F.code
        }
        if (D) {
            var z = z || [];
            if (z.push(Z), Z = "", Q.opts.passContext) Z += " " + D + ".call(this, ";
            else Z += " " + D + "( ";
            if (Z += " " + K + ", (dataPath || '')", Q.errorPath != '""') Z += " + " + Q.errorPath;
            var R = J ? "data" + (J - 1 || "") : "parentData",
                j = J ? Q.dataPathArr[J] : "parentDataProperty";
            Z += " , " + R + " , " + j + ", rootData)  ";
            var P = Z;
            if (Z = z.pop(), H) {
                if (!Q.async) throw Error("async schema referenced by sync schema");
                if (W) Z += " var " + V + "; ";
                if (Z += " try { await " + P + "; ", W) Z += " " + V + " = true; ";
                if (Z += " } catch (e) { if (!(e instanceof ValidationError)) throw e; if (vErrors === null) vErrors = e.errors; else vErrors = vErrors.concat(e.errors); errors = vErrors.length; ", W) Z += " " + V + " = false; ";
                if (Z += " } ", W) Z += " if (" + V + ") { "
            } else if (Z += " if (!" + P + ") { if (vErrors === null) vErrors = " + D + ".errors; else vErrors = vErrors.concat(" + D + ".errors); errors = vErrors.length; } ", W) Z += " else { "
        }
        return Z
    }
});
