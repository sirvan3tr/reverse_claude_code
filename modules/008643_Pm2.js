var Pm2 = U((pnZ, Tm2) => {
    Tm2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.schemaPath + Q.util.getProperty(B),
            W = Q.errSchemaPath + "/" + B,
            K = !Q.opts.allErrors,
            V = "data" + (J || ""),
            H = "valid" + Y,
            D = Q.opts.$data && X && X.$data,
            F;
        if (D) Z += " var schema" + Y + " = " + Q.util.getData(X.$data, J, Q.dataPathArr) + "; ", F = "schema" + Y;
        else F = X;
        if ((X || D) && Q.opts.uniqueItems !== !1) {
            if (D) Z += " var " + H + "; if (" + F + " === false || " + F + " === undefined) " + H + " = true; else if (typeof " + F + " != 'boolean') " + H + " = false; else { ";
            Z += " var i = " + V + ".length , " + H + " = true , j; if (i > 1) { ";
            var E = Q.schema.items && Q.schema.items.type,
                z = Array.isArray(E);
            if (!E || E == "object" || E == "array" || z && (E.indexOf("object") >= 0 || E.indexOf("array") >= 0)) Z += " outer: for (;i--;) { for (j = i; j--;) { if (equal(" + V + "[i], " + V + "[j])) { " + H + " = false; break outer; } } } ";
            else {
                Z += " var itemIndices = {}, item; for (;i--;) { var item = " + V + "[i]; ";
                var $ = "checkDataType" + (z ? "s" : "");
                if (Z += " if (" + Q.util[$](E, "item", Q.opts.strictNumbers, !0) + ") continue; ", z) Z += ` if (typeof item == 'string') item = '"' + item; `;
                Z += " if (typeof itemIndices[item] == 'number') { " + H + " = false; j = itemIndices[item]; break; } itemIndices[item] = i; } "
            }
            if (Z += " } ", D) Z += "  }  ";
            Z += " if (!" + H + ") {   ";
            var L = L || [];
            if (L.push(Z), Z = "", Q.createErrors !== !1) {
                if (Z += " { keyword: 'uniqueItems' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { i: i, j: j } ", Q.opts.messages !== !1) Z += " , message: 'should NOT have duplicate items (items ## ' + j + ' and ' + i + ' are identical)' ";
                if (Q.opts.verbose) {
                    if (Z += " , schema:  ", D) Z += "validate.schema" + I;
                    else Z += "" + X;
                    Z += "         , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " "
                }
                Z += " } "
            } else Z += " {} ";
            var N = Z;
            if (Z = L.pop(), !Q.compositeRule && K)
                if (Q.async) Z += " throw new ValidationError([" + N + "]); ";
                else Z += " validate.errors = [" + N + "]; return false; ";
            else Z += " var err = " + N + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
            if (Z += " } ", K) Z += " else { "
        } else if (K) Z += " if (true) { ";
        return Z
    }
});
