var ZH0 = U((S_2, x_2) => {
    (function() {
        var A, Q = {}.hasOwnProperty;
        x_2.exports = A = function() {
            class B {
                constructor(G) {
                    var Z, Y, J;
                    if (this.assertLegalChar = this.assertLegalChar.bind(this), this.assertLegalName = this.assertLegalName.bind(this), G || (G = {}), this.options = G, !this.options.version) this.options.version = "1.0";
                    Y = G.stringify || {};
                    for (Z in Y) {
                        if (!Q.call(Y, Z)) continue;
                        J = Y[Z], this[Z] = J
                    }
                }
                name(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalName("" + G || "")
                }
                text(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalChar(this.textEscape("" + G || ""))
                }
                cdata(G) {
                    if (this.options.noValidation) return G;
                    return G = "" + G || "", G = G.replace("]]>", "]]]]><![CDATA[>"), this.assertLegalChar(G)
                }
                comment(G) {
                    if (this.options.noValidation) return G;
                    if (G = "" + G || "", G.match(/--/)) throw Error("Comment text cannot contain double-hypen: " + G);
                    return this.assertLegalChar(G)
                }
                raw(G) {
                    if (this.options.noValidation) return G;
                    return "" + G || ""
                }
                attValue(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalChar(this.attEscape(G = "" + G || ""))
                }
                insTarget(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalChar("" + G || "")
                }
                insValue(G) {
                    if (this.options.noValidation) return G;
                    if (G = "" + G || "", G.match(/\?>/)) throw Error("Invalid processing instruction value: " + G);
                    return this.assertLegalChar(G)
                }
                xmlVersion(G) {
                    if (this.options.noValidation) return G;
                    if (G = "" + G || "", !G.match(/1\.[0-9]+/)) throw Error("Invalid version number: " + G);
                    return G
                }
                xmlEncoding(G) {
                    if (this.options.noValidation) return G;
                    if (G = "" + G || "", !G.match(/^[A-Za-z](?:[A-Za-z0-9._-])*$/)) throw Error("Invalid encoding: " + G);
                    return this.assertLegalChar(G)
                }
                xmlStandalone(G) {
                    if (this.options.noValidation) return G;
                    if (G) return "yes";
                    else return "no"
                }
                dtdPubID(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalChar("" + G || "")
                }
                dtdSysID(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalChar("" + G || "")
                }
                dtdElementValue(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalChar("" + G || "")
                }
                dtdAttType(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalChar("" + G || "")
                }
                dtdAttDefault(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalChar("" + G || "")
                }
                dtdEntityValue(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalChar("" + G || "")
                }
                dtdNData(G) {
                    if (this.options.noValidation) return G;
                    return this.assertLegalChar("" + G || "")
                }
                assertLegalChar(G) {
                    var Z, Y;
                    if (this.options.noValidation) return G;
                    if (this.options.version === "1.0") {
                        if (Z = /[\0-\x08\x0B\f\x0E-\x1F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/g, this.options.invalidCharReplacement !== void 0) G = G.replace(Z, this.options.invalidCharReplacement);
                        else if (Y = G.match(Z)) throw Error(`Invalid character in string: ${G} at index ${Y.index}`)
                    } else if (this.options.version === "1.1") {
                        if (Z = /[\0\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/g, this.options.invalidCharReplacement !== void 0) G = G.replace(Z, this.options.invalidCharReplacement);
                        else if (Y = G.match(Z)) throw Error(`Invalid character in string: ${G} at index ${Y.index}`)
                    }
                    return G
                }
                assertLegalName(G) {
                    var Z;
                    if (this.options.noValidation) return G;
                    if (G = this.assertLegalChar(G), Z = /^([:A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]|[\uD800-\uDB7F][\uDC00-\uDFFF])([\x2D\.0-:A-Z_a-z\xB7\xC0-\xD6\xD8-\xF6\xF8-\u037D\u037F-\u1FFF\u200C\u200D\u203F\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]|[\uD800-\uDB7F][\uDC00-\uDFFF])*$/, !G.match(Z)) throw Error(`Invalid character in name: ${G}`);
                    return G
                }
                textEscape(G) {
                    var Z;
                    if (this.options.noValidation) return G;
                    return Z = this.options.noDoubleEncoding ? /(?!&(lt|gt|amp|apos|quot);)&/g : /&/g, G.replace(Z, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#xD;")
                }
                attEscape(G) {
                    var Z;
                    if (this.options.noValidation) return G;
                    return Z = this.options.noDoubleEncoding ? /(?!&(lt|gt|amp|apos|quot);)&/g : /&/g, G.replace(Z, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;").replace(/\t/g, "&#x9;").replace(/\n/g, "&#xA;").replace(/\r/g, "&#xD;")
                }
            }
            return B.prototype.convertAttKey = "@", B.prototype.convertPIKey = "?", B.prototype.convertTextKey = "#text", B.prototype.convertCDataKey = "#cdata", B.prototype.convertCommentKey = "#comment", B.prototype.convertRawKey = "#raw", B
        }.call(this)
    }).call(S_2)
});
