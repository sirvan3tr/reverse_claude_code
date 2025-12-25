var Jm2 = U((TnZ, Ym2) => {
    Ym2.exports = function(Q, B, G) {
        var Z = " ",
            Y = Q.level,
            J = Q.dataLevel,
            X = Q.schema[B],
            I = Q.schemaPath + Q.util.getProperty(B),
            W = Q.errSchemaPath + "/" + B,
            K = !Q.opts.allErrors,
            V = "data" + (J || "");
        if (Q.opts.format === !1) {
            if (K) Z += " if (true) { ";
            return Z
        }
        var H = Q.opts.$data && X && X.$data,
            D;
        if (H) Z += " var schema" + Y + " = " + Q.util.getData(X.$data, J, Q.dataPathArr) + "; ", D = "schema" + Y;
        else D = X;
        var F = Q.opts.unknownFormats,
            E = Array.isArray(F);
        if (H) {
            var z = "format" + Y,
                $ = "isObject" + Y,
                L = "formatType" + Y;
            if (Z += " var " + z + " = formats[" + D + "]; var " + $ + " = typeof " + z + " == 'object' && !(" + z + " instanceof RegExp) && " + z + ".validate; var " + L + " = " + $ + " && " + z + ".type || 'string'; if (" + $ + ") { ", Q.async) Z += " var async" + Y + " = " + z + ".async; ";
            if (Z += " " + z + " = " + z + ".validate; } if (  ", H) Z += " (" + D + " !== undefined && typeof " + D + " != 'string') || ";
            if (Z += " (", F != "ignore") {
                if (Z += " (" + D + " && !" + z + " ", E) Z += " && self._opts.unknownFormats.indexOf(" + D + ") == -1 ";
                Z += ") || "
            }
            if (Z += " (" + z + " && " + L + " == '" + G + "' && !(typeof " + z + " == 'function' ? ", Q.async) Z += " (async" + Y + " ? await " + z + "(" + V + ") : " + z + "(" + V + ")) ";
            else Z += " " + z + "(" + V + ") ";
            Z += " : " + z + ".test(" + V + "))))) {"
        } else {
            var z = Q.formats[X];
            if (!z)
                if (F == "ignore") {
                    if (Q.logger.warn('unknown format "' + X + '" ignored in schema at path "' + Q.errSchemaPath + '"'), K) Z += " if (true) { ";
                    return Z
                } else if (E && F.indexOf(X) >= 0) {
                if (K) Z += " if (true) { ";
                return Z
            } else throw Error('unknown format "' + X + '" is used in schema at path "' + Q.errSchemaPath + '"');
            var $ = typeof z == "object" && !(z instanceof RegExp) && z.validate,
                L = $ && z.type || "string";
            if ($) {
                var N = z.async === !0;
                z = z.validate
            }
            if (L != G) {
                if (K) Z += " if (true) { ";
                return Z
            }
            if (N) {
                if (!Q.async) throw Error("async format in sync schema");
                var M = "formats" + Q.util.getProperty(X) + ".validate";
                Z += " if (!(await " + M + "(" + V + "))) { "
            } else {
                Z += " if (! ";
                var M = "formats" + Q.util.getProperty(X);
                if ($) M += ".validate";
                if (typeof z == "function") Z += " " + M + "(" + V + ") ";
                else Z += " " + M + ".test(" + V + ") ";
                Z += ") { "
            }
        }
        var R = R || [];
        if (R.push(Z), Z = "", Q.createErrors !== !1) {
            if (Z += " { keyword: 'format' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(W) + " , params: { format:  ", H) Z += "" + D;
            else Z += "" + Q.util.toQuotedString(X);
            if (Z += "  } ", Q.opts.messages !== !1) {
                if (Z += ` , message: 'should match format "`, H) Z += "' + " + D + " + '";
                else Z += "" + Q.util.escapeQuotes(X);
                Z += `"' `
            }
            if (Q.opts.verbose) {
                if (Z += " , schema:  ", H) Z += "validate.schema" + I;
                else Z += "" + Q.util.toQuotedString(X);
                Z += "         , parentSchema: validate.schema" + Q.schemaPath + " , data: " + V + " "
            }
            Z += " } "
        } else Z += " {} ";
        var j = Z;
        if (Z = R.pop(), !Q.compositeRule && K)
            if (Q.async) Z += " throw new ValidationError([" + j + "]); ";
            else Z += " validate.errors = [" + j + "]; return false; ";
        else Z += " var err = " + j + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (Z += " } ", K) Z += " else { ";
        return Z
    }
});
