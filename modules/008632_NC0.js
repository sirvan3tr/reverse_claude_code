var NC0 = U((xnZ, Vm2) => {
    Vm2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.schemaPath + Q.util.getProperty(B),
            W = Q.errSchemaPath + "/" + B,
            K = !Q.opts.allErrors,
            M, V = "data" + (J || ""),
            H = Q.opts.$data && X && X.$data,
            D;
        if (H) Z += " var schema" + Y + " = " + Q.util.getData(X.$data, J, Q.dataPathArr) + "; ", D = "schema" + Y;
        else D = X;
        var F = B == "maximum",
            E = F ? "exclusiveMaximum" : "exclusiveMinimum",
            z = Q.schema[E],
            $ = Q.opts.$data && z && z.$data,
            L = F ? "<" : ">",
            N = F ? ">" : "<",
            M = void 0;
        if (!(H || typeof X == "number" || X === void 0)) throw Error(B + " must be number");
        if (!($ || z === void 0 || typeof z == "number" || typeof z == "boolean")) throw Error(E + " must be number or boolean");
        if ($) {
            var R = Q.util.getData(z.$data, J, Q.dataPathArr),
                j = "exclusive" + Y,
                P = "exclType" + Y,
                b = "exclIsNumber" + Y,
                S = "op" + Y,
                u = "' + " + S + " + '";
            Z += " var schemaExcl" + Y + " = " + R + "; ", R = "schemaExcl" + Y, Z += " var " + j + "; var " + P + " = typeof " + R + "; if (" + P + " != 'boolean' && " + P + " != 'undefined' && " + P + " != 'number') { ";
            var M = E,
                g = g || [];
            if (g.push(Z), Z = "", Q.createErrors !== !1) {
                if (Z += " { keyword: '" + (M || "_exclusiveLimit") + "' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: {} ", Q.opts.messages !== !1) Z += " , message: '" + E + " should be boolean' ";
                if (Q.opts.verbose) Z += " , schema: validate.schema" + I + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " ";
                Z += " } "
            } else Z += " {} ";
            var s = Z;
            if (Z = g.pop(), !Q.compositeRule && K)
                if (Q.async) Z += " throw new ValidationError([" + s + "]); ";
                else Z += " validate.errors = [" + s + "]; return false; ";
            else Z += " var err = " + s + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
            if (Z += " } else if ( ", H) Z += " (" + D + " !== undefined && typeof " + D + " != 'number') || ";
            if (Z += " " + P + " == 'number' ? ( (" + j + " = " + D + " === undefined || " + R + " " + L + "= " + D + ") ? " + V + " " + N + "= " + R + " : " + V + " " + N + " " + D + " ) : ( (" + j + " = " + R + " === true) ? " + V + " " + N + "= " + D + " : " + V + " " + N + " " + D + " ) || " + V + " !== " + V + ") { var op" + Y + " = " + j + " ? '" + L + "' : '" + L + "='; ", X === void 0) M = E, W = Q.errSchemaPath + "/" + E, D = R, H = $
        } else {
            var b = typeof z == "number",
                u = L;
            if (b && H) {
                var S = "'" + u + "'";
                if (Z += " if ( ", H) Z += " (" + D + " !== undefined && typeof " + D + " != 'number') || ";
                Z += " ( " + D + " === undefined || " + z + " " + L + "= " + D + " ? " + V + " " + N + "= " + z + " : " + V + " " + N + " " + D + " ) || " + V + " !== " + V + ") { "
            } else {
                if (b && X === void 0) j = !0, M = E, W = Q.errSchemaPath + "/" + E, D = z, N += "=";
                else {
                    if (b) D = Math[F ? "min" : "max"](z, X);
                    if (z === (b ? D : !0)) j = !0, M = E, W = Q.errSchemaPath + "/" + E, N += "=";
                    else j = !1, u += "="
                }
                var S = "'" + u + "'";
                if (Z += " if ( ", H) Z += " (" + D + " !== undefined && typeof " + D + " != 'number') || ";
                Z += " " + V + " " + N + " " + D + " || " + V + " !== " + V + ") { "
            }
        }
        M = M || B;
        var g = g || [];
        if (g.push(Z), Z = "", Q.createErrors !== !1) {
            if (Z += " { keyword: '" + (M || "_limit") + "' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { comparison: " + S + ", limit: " + D + ", exclusive: " + j + " } ", Q.opts.messages !== !1)
                if (Z += " , message: 'should be " + u + " ", H) Z += "' + " + D;
                else Z += "" + D + "'";
            if (Q.opts.verbose) {
                if (Z += " , schema:  ", H) Z += "validate.schema" + I;
                else Z += "" + X;
                Z += "         , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " "
            }
            Z += " } "
        } else Z += " {} ";
        var s = Z;
        if (Z = g.pop(), !Q.compositeRule && K)
            if (Q.async) Z += " throw new ValidationError([" + s + "]); ";
            else Z += " validate.errors = [" + s + "]; return false; ";
        else Z += " var err = " + s + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (Z += " } ", K) Z += " else { ";
        return Z
    }
});
