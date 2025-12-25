var wC0 = U((CnZ, Lu2) => {
    Lu2.exports = function(Q, B, G) {
        var Z = "",
            Y = Q.schema.$async === !0,
            J = Q.util.schemaHasRulesExcept(Q.schema, Q.RULES.all, "$ref"),
            X = Q.self._getId(Q.schema);
        if (Q.opts.strictKeywords) {
            var I = Q.util.schemaUnknownRules(Q.schema, Q.RULES.keywords);
            if (I) {
                var W = "unknown keyword: " + I;
                if (Q.opts.strictKeywords === "log") Q.logger.warn(W);
                else throw Error(W)
            }
        }
        if (Q.isTop) {
            if (Z += " var validate = ", Y) Q.async = !0, Z += "async ";
            if (Z += "function(data, dataPath, parentData, parentDataProperty, rootData) { 'use strict'; ", X && (Q.opts.sourceCode || Q.opts.processCode)) Z += " " + ("/*# sourceURL=" + X + " */") + " "
        }
        if (typeof Q.schema == "boolean" || !(J || Q.schema.$ref)) {
            var B = "false schema",
                K = Q.level,
                V = Q.dataLevel,
                H = Q.schema[B],
                D = Q.schemaPath + Q.util.getProperty(B),
                F = Q.errSchemaPath + "/" + B,
                R = !Q.opts.allErrors,
                b, E = "data" + (V || ""),
                M = "valid" + K;
            if (Q.schema === !1) {
                if (Q.isTop) R = !0;
                else Z += " var " + M + " = false; ";
                var z = z || [];
                if (z.push(Z), Z = "", Q.createErrors !== !1) {
                    if (Z += " { keyword: '" + (b || "false schema") + "' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(F) + " , params: {} ", Q.opts.messages !== !1) Z += " , message: 'boolean schema is false' ";
                    if (Q.opts.verbose) Z += " , schema: false , parentSchema: validate.schema" + Q.schemaPath + " , data: " + E + " ";
                    Z += " } "
                } else Z += " {} ";
                var $ = Z;
                if (Z = z.pop(), !Q.compositeRule && R)
                    if (Q.async) Z += " throw new ValidationError([" + $ + "]); ";
                    else Z += " validate.errors = [" + $ + "]; return false; ";
                else Z += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; "
            } else if (Q.isTop)
                if (Y) Z += " return data; ";
                else Z += " validate.errors = null; return true; ";
            else Z += " var " + M + " = true; ";
            if (Q.isTop) Z += " }; return validate; ";
            return Z
        }
        if (Q.isTop) {
            var L = Q.isTop,
                K = Q.level = 0,
                V = Q.dataLevel = 0,
                E = "data";
            if (Q.rootId = Q.resolve.fullPath(Q.self._getId(Q.root.schema)), Q.baseId = Q.baseId || Q.rootId, delete Q.isTop, Q.dataPathArr = [""], Q.schema.default !== void 0 && Q.opts.useDefaults && Q.opts.strictDefaults) {
                var N = "default is ignored in the schema root";
                if (Q.opts.strictDefaults === "log") Q.logger.warn(N);
                else throw Error(N)
            }
            Z += " var vErrors = null; ", Z += " var errors = 0;     ", Z += " if (rootData === undefined) rootData = data; "
        } else {
            var {
                level: K,
                dataLevel: V
            } = Q, E = "data" + (V || "");
            if (X) Q.baseId = Q.resolve.url(Q.baseId, X);
            if (Y && !Q.async) throw Error("async schema in sync schema");
            Z += " var errs_" + K + " = errors;"
        }
        var M = "valid" + K,
            R = !Q.opts.allErrors,
            j = "",
            P = "",
            b, S = Q.schema.type,
            u = Array.isArray(S);
        if (S && Q.opts.nullable && Q.schema.nullable === !0) {
            if (u) {
                if (S.indexOf("null") == -1) S = S.concat("null")
            } else if (S != "null") S = [S, "null"], u = !0
        }
        if (u && S.length == 1) S = S[0], u = !1;
        if (Q.schema.$ref && J) {
            if (Q.opts.extendRefs == "fail") throw Error('$ref: validation keywords used in schema at path "' + Q.errSchemaPath + '" (see option extendRefs)');
            else if (Q.opts.extendRefs !== !0) J = !1, Q.logger.warn('$ref: keywords ignored in schema at path "' + Q.errSchemaPath + '"')
        }
        if (Q.schema.$comment && Q.opts.$comment) Z += " " + Q.RULES.all.$comment.code(Q, "$comment");
        if (S) {
            if (Q.opts.coerceTypes) var g = Q.util.coerceToTypes(Q.opts.coerceTypes, S);
            var s = Q.RULES.types[S];
            if (g || u || s === !0 || s && !MA(s)) {
                var D = Q.schemaPath + ".type",
                    F = Q.errSchemaPath + "/type",
                    D = Q.schemaPath + ".type",
                    F = Q.errSchemaPath + "/type",
                    c = u ? "checkDataTypes" : "checkDataType";
                if (Z += " if (" + Q.util[c](S, E, Q.opts.strictNumbers, !0) + ") { ", g) {
                    var v = "dataType" + K,
                        d = "coerced" + K;
                    if (Z += " var " + v + " = typeof " + E + "; var " + d + " = undefined; ", Q.opts.coerceTypes == "array") Z += " if (" + v + " == 'object' && Array.isArray(" + E + ") && " + E + ".length == 1) { " + E + " = " + E + "[0]; " + v + " = typeof " + E + "; if (" + Q.util.checkDataType(Q.schema.type, E, Q.opts.strictNumbers) + ") " + d + " = " + E + "; } ";
                    Z += " if (" + d + " !== undefined) ; ";
                    var e = g;
                    if (e) {
                        var QA, TA = -1,
                            wA = e.length - 1;
                        while (TA < wA)
                            if (QA = e[TA += 1], QA == "string") Z += " else if (" + v + " == 'number' || " + v + " == 'boolean') " + d + " = '' + " + E + "; else if (" + E + " === null) " + d + " = ''; ";
                            else if (QA == "number" || QA == "integer") {
                            if (Z += " else if (" + v + " == 'boolean' || " + E + " === null || (" + v + " == 'string' && " + E + " && " + E + " == +" + E + " ", QA == "integer") Z += " && !(" + E + " % 1)";
                            Z += ")) " + d + " = +" + E + "; "
                        } else if (QA == "boolean") Z += " else if (" + E + " === 'false' || " + E + " === 0 || " + E + " === null) " + d + " = false; else if (" + E + " === 'true' || " + E + " === 1) " + d + " = true; ";
                        else if (QA == "null") Z += " else if (" + E + " === '' || " + E + " === 0 || " + E + " === false) " + d + " = null; ";
                        else if (Q.opts.coerceTypes == "array" && QA == "array") Z += " else if (" + v + " == 'string' || " + v + " == 'number' || " + v + " == 'boolean' || " + E + " == null) " + d + " = [" + E + "]; "
                    }
                    Z += " else {   ";
                    var z = z || [];
                    if (z.push(Z), Z = "", Q.createErrors !== !1) {
                        if (Z += " { keyword: '" + (b || "type") + "' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(F) + " , params: { type: '", u) Z += "" + S.join(",");
                        else Z += "" + S;
                        if (Z += "' } ", Q.opts.messages !== !1) {
                            if (Z += " , message: 'should be ", u) Z += "" + S.join(",");
                            else Z += "" + S;
                            Z += "' "
                        }
                        if (Q.opts.verbose) Z += " , schema: validate.schema" + D + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + E + " ";
                        Z += " } "
                    } else Z += " {} ";
                    var $ = Z;
                    if (Z = z.pop(), !Q.compositeRule && R)
                        if (Q.async) Z += " throw new ValidationError([" + $ + "]); ";
                        else Z += " validate.errors = [" + $ + "]; return false; ";
                    else Z += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                    Z += " } if (" + d + " !== undefined) {  ";
                    var zA = V ? "data" + (V - 1 || "") : "parentData",
                        SA = V ? Q.dataPathArr[V] : "parentDataProperty";
                    if (Z += " " + E + " = " + d + "; ", !V) Z += "if (" + zA + " !== undefined)";
                    Z += " " + zA + "[" + SA + "] = " + d + "; } "
                } else {
                    var z = z || [];
                    if (z.push(Z), Z = "", Q.createErrors !== !1) {
                        if (Z += " { keyword: '" + (b || "type") + "' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(F) + " , params: { type: '", u) Z += "" + S.join(",");
                        else Z += "" + S;
                        if (Z += "' } ", Q.opts.messages !== !1) {
                            if (Z += " , message: 'should be ", u) Z += "" + S.join(",");
                            else Z += "" + S;
                            Z += "' "
                        }
                        if (Q.opts.verbose) Z += " , schema: validate.schema" + D + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + E + " ";
                        Z += " } "
                    } else Z += " {} ";
                    var $ = Z;
                    if (Z = z.pop(), !Q.compositeRule && R)
                        if (Q.async) Z += " throw new ValidationError([" + $ + "]); ";
                        else Z += " validate.errors = [" + $ + "]; return false; ";
                    else Z += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; "
                }
                Z += " } "
            }
        }
        if (Q.schema.$ref && !J) {
            if (Z += " " + Q.RULES.all.$ref.code(Q, "$ref") + " ", R) {
                if (Z += " } if (errors === ", L) Z += "0";
                else Z += "errs_" + K;
                Z += ") { ", P += "}"
            }
        } else {
            var _A = Q.RULES;
            if (_A) {
                var s, YA = -1,
                    RA = _A.length - 1;
                while (YA < RA)
                    if (s = _A[YA += 1], MA(s)) {
                        if (s.type) Z += " if (" + Q.util.checkDataType(s.type, E, Q.opts.strictNumbers) + ") { ";
                        if (Q.opts.useDefaults) {
                            if (s.type == "object" && Q.schema.properties) {
                                var H = Q.schema.properties,
                                    EA = Object.keys(H),
                                    xA = EA;
                                if (xA) {
                                    var DA, mA = -1,
                                        AA = xA.length - 1;
                                    while (mA < AA) {
                                        DA = xA[mA += 1];
                                        var WA = H[DA];
                                        if (WA.default !== void 0) {
                                            var qA = E + Q.util.getProperty(DA);
                                            if (Q.compositeRule) {
                                                if (Q.opts.strictDefaults) {
                                                    var N = "default is ignored for: " + qA;
                                                    if (Q.opts.strictDefaults === "log") Q.logger.warn(N);
                                                    else throw Error(N)
                                                }
                                            } else {
                                                if (Z += " if (" + qA + " === undefined ", Q.opts.useDefaults == "empty") Z += " || " + qA + " === null || " + qA + " === '' ";
                                                if (Z += " ) " + qA + " = ", Q.opts.useDefaults == "shared") Z += " " + Q.useDefault(WA.default) + " ";
                                                else Z += " " + JSON.stringify(WA.default) + " ";
                                                Z += "; "
                                            }
                                        }
                                    }
                                }
                            } else if (s.type == "array" && Array.isArray(Q.schema.items)) {
                                var $A = Q.schema.items;
                                if ($A) {
                                    var WA, TA = -1,
                                        KA = $A.length - 1;
                                    while (TA < KA)
                                        if (WA = $A[TA += 1], WA.default !== void 0) {
                                            var qA = E + "[" + TA + "]";
                                            if (Q.compositeRule) {
                                                if (Q.opts.strictDefaults) {
                                                    var N = "default is ignored for: " + qA;
                                                    if (Q.opts.strictDefaults === "log") Q.logger.warn(N);
                                                    else throw Error(N)
                                                }
                                            } else {
                                                if (Z += " if (" + qA + " === undefined ", Q.opts.useDefaults == "empty") Z += " || " + qA + " === null || " + qA + " === '' ";
                                                if (Z += " ) " + qA + " = ", Q.opts.useDefaults == "shared") Z += " " + Q.useDefault(WA.default) + " ";
                                                else Z += " " + JSON.stringify(WA.default) + " ";
                                                Z += "; "
                                            }
                                        }
                                }
                            }
                        }
                        var CA = s.rules;
                        if (CA) {
                            var kA, fA = -1,
                                Q1 = CA.length - 1;
                            while (fA < Q1)
                                if (kA = CA[fA += 1], tA(kA)) {
                                    var W1 = kA.code(Q, kA.keyword, s.type);
                                    if (W1) {
                                        if (Z += " " + W1 + " ", R) j += "}"
                                    }
                                }
                        }
                        if (R) Z += " " + j + " ", j = "";
                        if (s.type) {
                            if (Z += " } ", S && S === s.type && !g) {
                                Z += " else { ";
                                var D = Q.schemaPath + ".type",
                                    F = Q.errSchemaPath + "/type",
                                    z = z || [];
                                if (z.push(Z), Z = "", Q.createErrors !== !1) {
                                    if (Z += " { keyword: '" + (b || "type") + "' , dataPath: (dataPath || '') + " + Q.errorPath + " , schemaPath: " + Q.util.toQuotedString(F) + " , params: { type: '", u) Z += "" + S.join(",");
                                    else Z += "" + S;
                                    if (Z += "' } ", Q.opts.messages !== !1) {
                                        if (Z += " , message: 'should be ", u) Z += "" + S.join(",");
                                        else Z += "" + S;
                                        Z += "' "
                                    }
                                    if (Q.opts.verbose) Z += " , schema: validate.schema" + D + " , parentSchema: validate.schema" + Q.schemaPath + " , data: " + E + " ";
                                    Z += " } "
                                } else Z += " {} ";
                                var $ = Z;
                                if (Z = z.pop(), !Q.compositeRule && R)
                                    if (Q.async) Z += " throw new ValidationError([" + $ + "]); ";
                                    else Z += " validate.errors = [" + $ + "]; return false; ";
                                else Z += " var err = " + $ + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                                Z += " } "
                            }
                        }
                        if (R) {
                            if (Z += " if (errors === ", L) Z += "0";
                            else Z += "errs_" + K;
                            Z += ") { ", P += "}"
                        }
                    }
            }
        }
        if (R) Z += " " + P + " ";
        if (L) {
            if (Y) Z += " if (errors === 0) return data;           ", Z += " else throw new ValidationError(vErrors); ";
            else Z += " validate.errors = vErrors; ", Z += " return errors === 0;       ";
            Z += " }; return validate;"
        } else Z += " var " + M + " = errors === errs_" + K + ";";

        function MA(_1) {
            var H0 = _1.rules;
            for (var AQ = 0; AQ < H0.length; AQ++)
                if (tA(H0[AQ])) return !0
        }

        function tA(_1) {
            return Q.schema[_1.keyword] !== void 0 || _1.implements && m1(_1)
        }

        function m1(_1) {
            var H0 = _1.implements;
            for (var AQ = 0; AQ < H0.length; AQ++)
                if (Q.schema[H0[AQ]] !== void 0) return !0
        }
        return Z
    }
});
