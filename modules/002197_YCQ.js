var YCQ = U((Lr7, ZCQ) => {
    (() => {
        var A = {
                d: (FA, OA) => {
                    for (var X1 in OA) A.o(OA, X1) && !A.o(FA, X1) && Object.defineProperty(FA, X1, {
                        enumerable: !0,
                        get: OA[X1]
                    })
                },
                o: (FA, OA) => Object.prototype.hasOwnProperty.call(FA, OA),
                r: (FA) => {
                    typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(FA, Symbol.toStringTag, {
                        value: "Module"
                    }), Object.defineProperty(FA, "__esModule", {
                        value: !0
                    })
                }
            },
            Q = {};
        A.r(Q), A.d(Q, {
            XMLBuilder: () => $1,
            XMLParser: () => _1,
            XMLValidator: () => j0
        });
        let B = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD",
            G = new RegExp("^[" + B + "][" + B + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");

        function Z(FA, OA) {
            let X1 = [],
                O1 = OA.exec(FA);
            for (; O1;) {
                let C1 = [];
                C1.startIndex = OA.lastIndex - O1[0].length;
                let z1 = O1.length;
                for (let Y0 = 0; Y0 < z1; Y0++) C1.push(O1[Y0]);
                X1.push(C1), O1 = OA.exec(FA)
            }
            return X1
        }
        let Y = function(FA) {
                return G.exec(FA) != null
            },
            J = {
                allowBooleanAttributes: !1,
                unpairedTags: []
            };

        function X(FA, OA) {
            OA = Object.assign({}, J, OA);
            let X1 = [],
                O1 = !1,
                C1 = !1;
            FA[0] === "\uFEFF" && (FA = FA.substr(1));
            for (let z1 = 0; z1 < FA.length; z1++)
                if (FA[z1] === "<" && FA[z1 + 1] === "?") {
                    if (z1 += 2, z1 = W(FA, z1), z1.err) return z1
                } else {
                    if (FA[z1] !== "<") {
                        if (I(FA[z1])) continue;
                        return $("InvalidChar", "char '" + FA[z1] + "' is not expected.", N(FA, z1))
                    } {
                        let Y0 = z1;
                        if (z1++, FA[z1] === "!") {
                            z1 = K(FA, z1);
                            continue
                        } {
                            let Z0 = !1;
                            FA[z1] === "/" && (Z0 = !0, z1++);
                            let J0 = "";
                            for (; z1 < FA.length && FA[z1] !== ">" && FA[z1] !== " " && FA[z1] !== "\t" && FA[z1] !== `
` && FA[z1] !== "\r"; z1++) J0 += FA[z1];
                            if (J0 = J0.trim(), J0[J0.length - 1] === "/" && (J0 = J0.substring(0, J0.length - 1), z1--), !Y(J0)) {
                                let QB;
                                return QB = J0.trim().length === 0 ? "Invalid space after '<'." : "Tag '" + J0 + "' is an invalid name.", $("InvalidTag", QB, N(FA, z1))
                            }
                            let $Q = D(FA, z1);
                            if ($Q === !1) return $("InvalidAttr", "Attributes for '" + J0 + "' have open quote.", N(FA, z1));
                            let yB = $Q.value;
                            if (z1 = $Q.index, yB[yB.length - 1] === "/") {
                                let QB = z1 - yB.length;
                                yB = yB.substring(0, yB.length - 1);
                                let R2 = E(yB, OA);
                                if (R2 !== !0) return $(R2.err.code, R2.err.msg, N(FA, QB + R2.err.line));
                                O1 = !0
                            } else if (Z0) {
                                if (!$Q.tagClosed) return $("InvalidTag", "Closing tag '" + J0 + "' doesn't have proper closing.", N(FA, z1));
                                if (yB.trim().length > 0) return $("InvalidTag", "Closing tag '" + J0 + "' can't have attributes or invalid starting.", N(FA, Y0));
                                if (X1.length === 0) return $("InvalidTag", "Closing tag '" + J0 + "' has not been opened.", N(FA, Y0));
                                {
                                    let QB = X1.pop();
                                    if (J0 !== QB.tagName) {
                                        let R2 = N(FA, QB.tagStartPos);
                                        return $("InvalidTag", "Expected closing tag '" + QB.tagName + "' (opened in line " + R2.line + ", col " + R2.col + ") instead of closing tag '" + J0 + "'.", N(FA, Y0))
                                    }
                                    X1.length == 0 && (C1 = !0)
                                }
                            } else {
                                let QB = E(yB, OA);
                                if (QB !== !0) return $(QB.err.code, QB.err.msg, N(FA, z1 - yB.length + QB.err.line));
                                if (C1 === !0) return $("InvalidXml", "Multiple possible root nodes found.", N(FA, z1));
                                OA.unpairedTags.indexOf(J0) !== -1 || X1.push({
                                    tagName: J0,
                                    tagStartPos: Y0
                                }), O1 = !0
                            }
                            for (z1++; z1 < FA.length; z1++)
                                if (FA[z1] === "<") {
                                    if (FA[z1 + 1] === "!") {
                                        z1++, z1 = K(FA, z1);
                                        continue
                                    }
                                    if (FA[z1 + 1] !== "?") break;
                                    if (z1 = W(FA, ++z1), z1.err) return z1
                                } else if (FA[z1] === "&") {
                                let QB = z(FA, z1);
                                if (QB == -1) return $("InvalidChar", "char '&' is not expected.", N(FA, z1));
                                z1 = QB
                            } else if (C1 === !0 && !I(FA[z1])) return $("InvalidXml", "Extra text at the end", N(FA, z1));
                            FA[z1] === "<" && z1--
                        }
                    }
                } return O1 ? X1.length == 1 ? $("InvalidTag", "Unclosed tag '" + X1[0].tagName + "'.", N(FA, X1[0].tagStartPos)) : !(X1.length > 0) || $("InvalidXml", "Invalid '" + JSON.stringify(X1.map((z1) => z1.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", {
                line: 1,
                col: 1
            }) : $("InvalidXml", "Start tag expected.", 1)
        }

        function I(FA) {
            return FA === " " || FA === "\t" || FA === `
` || FA === "\r"
        }

        function W(FA, OA) {
            let X1 = OA;
            for (; OA < FA.length; OA++)
                if (FA[OA] != "?" && FA[OA] != " ");
                else {
                    let O1 = FA.substr(X1, OA - X1);
                    if (OA > 5 && O1 === "xml") return $("InvalidXml", "XML declaration allowed only at the start of the document.", N(FA, OA));
                    if (FA[OA] == "?" && FA[OA + 1] == ">") {
                        OA++;
                        break
                    }
                } return OA
        }

        function K(FA, OA) {
            if (FA.length > OA + 5 && FA[OA + 1] === "-" && FA[OA + 2] === "-") {
                for (OA += 3; OA < FA.length; OA++)
                    if (FA[OA] === "-" && FA[OA + 1] === "-" && FA[OA + 2] === ">") {
                        OA += 2;
                        break
                    }
            } else if (FA.length > OA + 8 && FA[OA + 1] === "D" && FA[OA + 2] === "O" && FA[OA + 3] === "C" && FA[OA + 4] === "T" && FA[OA + 5] === "Y" && FA[OA + 6] === "P" && FA[OA + 7] === "E") {
                let X1 = 1;
                for (OA += 8; OA < FA.length; OA++)
                    if (FA[OA] === "<") X1++;
                    else if (FA[OA] === ">" && (X1--, X1 === 0)) break
            } else if (FA.length > OA + 9 && FA[OA + 1] === "[" && FA[OA + 2] === "C" && FA[OA + 3] === "D" && FA[OA + 4] === "A" && FA[OA + 5] === "T" && FA[OA + 6] === "A" && FA[OA + 7] === "[") {
                for (OA += 8; OA < FA.length; OA++)
                    if (FA[OA] === "]" && FA[OA + 1] === "]" && FA[OA + 2] === ">") {
                        OA += 2;
                        break
                    }
            }
            return OA
        }
        let V = '"',
            H = "'";

        function D(FA, OA) {
            let X1 = "",
                O1 = "",
                C1 = !1;
            for (; OA < FA.length; OA++) {
                if (FA[OA] === V || FA[OA] === H) O1 === "" ? O1 = FA[OA] : O1 !== FA[OA] || (O1 = "");
                else if (FA[OA] === ">" && O1 === "") {
                    C1 = !0;
                    break
                }
                X1 += FA[OA]
            }
            return O1 === "" && {
                value: X1,
                index: OA,
                tagClosed: C1
            }
        }
        let F = new RegExp(`(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`, "g");

        function E(FA, OA) {
            let X1 = Z(FA, F),
                O1 = {};
            for (let C1 = 0; C1 < X1.length; C1++) {
                if (X1[C1][1].length === 0) return $("InvalidAttr", "Attribute '" + X1[C1][2] + "' has no space in starting.", M(X1[C1]));
                if (X1[C1][3] !== void 0 && X1[C1][4] === void 0) return $("InvalidAttr", "Attribute '" + X1[C1][2] + "' is without value.", M(X1[C1]));
                if (X1[C1][3] === void 0 && !OA.allowBooleanAttributes) return $("InvalidAttr", "boolean attribute '" + X1[C1][2] + "' is not allowed.", M(X1[C1]));
                let z1 = X1[C1][2];
                if (!L(z1)) return $("InvalidAttr", "Attribute '" + z1 + "' is an invalid name.", M(X1[C1]));
                if (O1.hasOwnProperty(z1)) return $("InvalidAttr", "Attribute '" + z1 + "' is repeated.", M(X1[C1]));
                O1[z1] = 1
            }
            return !0
        }

        function z(FA, OA) {
            if (FA[++OA] === ";") return -1;
            if (FA[OA] === "#") return function(O1, C1) {
                let z1 = /\d/;
                for (O1[C1] === "x" && (C1++, z1 = /[\da-fA-F]/); C1 < O1.length; C1++) {
                    if (O1[C1] === ";") return C1;
                    if (!O1[C1].match(z1)) break
                }
                return -1
            }(FA, ++OA);
            let X1 = 0;
            for (; OA < FA.length; OA++, X1++)
                if (!(FA[OA].match(/\w/) && X1 < 20)) {
                    if (FA[OA] === ";") break;
                    return -1
                } return OA
        }

        function $(FA, OA, X1) {
            return {
                err: {
                    code: FA,
                    msg: OA,
                    line: X1.line || X1,
                    col: X1.col
                }
            }
        }

        function L(FA) {
            return Y(FA)
        }

        function N(FA, OA) {
            let X1 = FA.substring(0, OA).split(/\r?\n/);
            return {
                line: X1.length,
                col: X1[X1.length - 1].length + 1
            }
        }

        function M(FA) {
            return FA.startIndex + FA[1].length
        }
        let R = {
                preserveOrder: !1,
                attributeNamePrefix: "@_",
                attributesGroupName: !1,
                textNodeName: "#text",
                ignoreAttributes: !0,
                removeNSPrefix: !1,
                allowBooleanAttributes: !1,
                parseTagValue: !0,
                parseAttributeValue: !1,
                trimValues: !0,
                cdataPropName: !1,
                numberParseOptions: {
                    hex: !0,
                    leadingZeros: !0,
                    eNotation: !0
                },
                tagValueProcessor: function(FA, OA) {
                    return OA
                },
                attributeValueProcessor: function(FA, OA) {
                    return OA
                },
                stopNodes: [],
                alwaysCreateTextNode: !1,
                isArray: () => !1,
                commentPropName: !1,
                unpairedTags: [],
                processEntities: !0,
                htmlEntities: !1,
                ignoreDeclaration: !1,
                ignorePiTags: !1,
                transformTagName: !1,
                transformAttributeName: !1,
                updateTag: function(FA, OA, X1) {
                    return FA
                },
                captureMetaData: !1
            },
            j;
        j = typeof Symbol != "function" ? "@@xmlMetadata" : Symbol("XML Node Metadata");
        class P {
            constructor(FA) {
                this.tagname = FA, this.child = [], this[":@"] = {}
            }
            add(FA, OA) {
                FA === "__proto__" && (FA = "#__proto__"), this.child.push({
                    [FA]: OA
                })
            }
            addChild(FA, OA) {
                FA.tagname === "__proto__" && (FA.tagname = "#__proto__"), FA[":@"] && Object.keys(FA[":@"]).length > 0 ? this.child.push({
                    [FA.tagname]: FA.child,
                    ":@": FA[":@"]
                }) : this.child.push({
                    [FA.tagname]: FA.child
                }), OA !== void 0 && (this.child[this.child.length - 1][j] = {
                    startIndex: OA
                })
            }
            static getMetaDataSymbol() {
                return j
            }
        }

        function b(FA, OA) {
            let X1 = {};
            if (FA[OA + 3] !== "O" || FA[OA + 4] !== "C" || FA[OA + 5] !== "T" || FA[OA + 6] !== "Y" || FA[OA + 7] !== "P" || FA[OA + 8] !== "E") throw Error("Invalid Tag instead of DOCTYPE");
            {
                OA += 9;
                let O1 = 1,
                    C1 = !1,
                    z1 = !1,
                    Y0 = "";
                for (; OA < FA.length; OA++)
                    if (FA[OA] !== "<" || z1)
                        if (FA[OA] === ">") {
                            if (z1 ? FA[OA - 1] === "-" && FA[OA - 2] === "-" && (z1 = !1, O1--) : O1--, O1 === 0) break
                        } else FA[OA] === "[" ? C1 = !0 : Y0 += FA[OA];
                else {
                    if (C1 && v(FA, "!ENTITY", OA)) {
                        let Z0, J0;
                        OA += 7, [Z0, J0, OA] = u(FA, OA + 1), J0.indexOf("&") === -1 && (X1[Z0] = {
                            regx: RegExp(`&${Z0};`, "g"),
                            val: J0
                        })
                    } else if (C1 && v(FA, "!ELEMENT", OA)) {
                        OA += 8;
                        let {
                            index: Z0
                        } = c(FA, OA + 1);
                        OA = Z0
                    } else if (C1 && v(FA, "!ATTLIST", OA)) OA += 8;
                    else if (C1 && v(FA, "!NOTATION", OA)) {
                        OA += 9;
                        let {
                            index: Z0
                        } = g(FA, OA + 1);
                        OA = Z0
                    } else {
                        if (!v(FA, "!--", OA)) throw Error("Invalid DOCTYPE");
                        z1 = !0
                    }
                    O1++, Y0 = ""
                }
                if (O1 !== 0) throw Error("Unclosed DOCTYPE")
            }
            return {
                entities: X1,
                i: OA
            }
        }
        let S = (FA, OA) => {
            for (; OA < FA.length && /\s/.test(FA[OA]);) OA++;
            return OA
        };

        function u(FA, OA) {
            OA = S(FA, OA);
            let X1 = "";
            for (; OA < FA.length && !/\s/.test(FA[OA]) && FA[OA] !== '"' && FA[OA] !== "'";) X1 += FA[OA], OA++;
            if (d(X1), OA = S(FA, OA), FA.substring(OA, OA + 6).toUpperCase() === "SYSTEM") throw Error("External entities are not supported");
            if (FA[OA] === "%") throw Error("Parameter entities are not supported");
            let O1 = "";
            return [OA, O1] = s(FA, OA, "entity"), [X1, O1, --OA]
        }

        function g(FA, OA) {
            OA = S(FA, OA);
            let X1 = "";
            for (; OA < FA.length && !/\s/.test(FA[OA]);) X1 += FA[OA], OA++;
            d(X1), OA = S(FA, OA);
            let O1 = FA.substring(OA, OA + 6).toUpperCase();
            if (O1 !== "SYSTEM" && O1 !== "PUBLIC") throw Error(`Expected SYSTEM or PUBLIC, found "${O1}"`);
            OA += O1.length, OA = S(FA, OA);
            let C1 = null,
                z1 = null;
            if (O1 === "PUBLIC")[OA, C1] = s(FA, OA, "publicIdentifier"), FA[OA = S(FA, OA)] !== '"' && FA[OA] !== "'" || ([OA, z1] = s(FA, OA, "systemIdentifier"));
            else if (O1 === "SYSTEM" && ([OA, z1] = s(FA, OA, "systemIdentifier"), !z1)) throw Error("Missing mandatory system identifier for SYSTEM notation");
            return {
                notationName: X1,
                publicIdentifier: C1,
                systemIdentifier: z1,
                index: --OA
            }
        }

        function s(FA, OA, X1) {
            let O1 = "",
                C1 = FA[OA];
            if (C1 !== '"' && C1 !== "'") throw Error(`Expected quoted string, found "${C1}"`);
            for (OA++; OA < FA.length && FA[OA] !== C1;) O1 += FA[OA], OA++;
            if (FA[OA] !== C1) throw Error(`Unterminated ${X1} value`);
            return [++OA, O1]
        }

        function c(FA, OA) {
            OA = S(FA, OA);
            let X1 = "";
            for (; OA < FA.length && !/\s/.test(FA[OA]);) X1 += FA[OA], OA++;
            if (!d(X1)) throw Error(`Invalid element name: "${X1}"`);
            let O1 = "";
            if (FA[OA = S(FA, OA)] === "E" && v(FA, "MPTY", OA)) OA += 4;
            else if (FA[OA] === "A" && v(FA, "NY", OA)) OA += 2;
            else {
                if (FA[OA] !== "(") throw Error(`Invalid Element Expression, found "${FA[OA]}"`);
                for (OA++; OA < FA.length && FA[OA] !== ")";) O1 += FA[OA], OA++;
                if (FA[OA] !== ")") throw Error("Unterminated content model")
            }
            return {
                elementName: X1,
                contentModel: O1.trim(),
                index: OA
            }
        }

        function v(FA, OA, X1) {
            for (let O1 = 0; O1 < OA.length; O1++)
                if (OA[O1] !== FA[X1 + O1 + 1]) return !1;
            return !0
        }

        function d(FA) {
            if (Y(FA)) return FA;
            throw Error(`Invalid entity name ${FA}`)
        }
        let e = /^[-+]?0x[a-fA-F0-9]+$/,
            QA = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/,
            TA = {
                hex: !0,
                leadingZeros: !0,
                decimalPoint: ".",
                eNotation: !0
            },
            wA = /^([-+])?(0*)(\d*(\.\d*)?[eE][-\+]?\d+)$/;

        function zA(FA) {
            return typeof FA == "function" ? FA : Array.isArray(FA) ? (OA) => {
                for (let X1 of FA) {
                    if (typeof X1 == "string" && OA === X1) return !0;
                    if (X1 instanceof RegExp && X1.test(OA)) return !0
                }
            } : () => !1
        }
        class SA {
            constructor(FA) {
                this.options = FA, this.currentNode = null, this.tagsNodeStack = [], this.docTypeEntities = {}, this.lastEntities = {
                    apos: {
                        regex: /&(apos|#39|#x27);/g,
                        val: "'"
                    },
                    gt: {
                        regex: /&(gt|#62|#x3E);/g,
                        val: ">"
                    },
                    lt: {
                        regex: /&(lt|#60|#x3C);/g,
                        val: "<"
                    },
                    quot: {
                        regex: /&(quot|#34|#x22);/g,
                        val: '"'
                    }
                }, this.ampEntity = {
                    regex: /&(amp|#38|#x26);/g,
                    val: "&"
                }, this.htmlEntities = {
                    space: {
                        regex: /&(nbsp|#160);/g,
                        val: " "
                    },
                    cent: {
                        regex: /&(cent|#162);/g,
                        val: "¢"
                    },
                    pound: {
                        regex: /&(pound|#163);/g,
                        val: "£"
                    },
                    yen: {
                        regex: /&(yen|#165);/g,
                        val: "¥"
                    },
                    euro: {
                        regex: /&(euro|#8364);/g,
                        val: "€"
                    },
                    copyright: {
                        regex: /&(copy|#169);/g,
                        val: "©"
                    },
                    reg: {
                        regex: /&(reg|#174);/g,
                        val: "®"
                    },
                    inr: {
                        regex: /&(inr|#8377);/g,
                        val: "₹"
                    },
                    num_dec: {
                        regex: /&#([0-9]{1,7});/g,
                        val: (OA, X1) => String.fromCodePoint(Number.parseInt(X1, 10))
                    },
                    num_hex: {
                        regex: /&#x([0-9a-fA-F]{1,6});/g,
                        val: (OA, X1) => String.fromCodePoint(Number.parseInt(X1, 16))
                    }
                }, this.addExternalEntities = _A, this.parseXml = DA, this.parseTextData = YA, this.resolveNameSpace = RA, this.buildAttributesMap = xA, this.isItStopNode = qA, this.replaceEntitiesValue = AA, this.readStopNodeData = CA, this.saveTextToParentTag = WA, this.addChild = mA, this.ignoreAttributesFn = zA(this.options.ignoreAttributes)
            }
        }

        function _A(FA) {
            let OA = Object.keys(FA);
            for (let X1 = 0; X1 < OA.length; X1++) {
                let O1 = OA[X1];
                this.lastEntities[O1] = {
                    regex: new RegExp("&" + O1 + ";", "g"),
                    val: FA[O1]
                }
            }
        }

        function YA(FA, OA, X1, O1, C1, z1, Y0) {
            if (FA !== void 0 && (this.options.trimValues && !O1 && (FA = FA.trim()), FA.length > 0)) {
                Y0 || (FA = this.replaceEntitiesValue(FA));
                let Z0 = this.options.tagValueProcessor(OA, FA, X1, C1, z1);
                return Z0 == null ? FA : typeof Z0 != typeof FA || Z0 !== FA ? Z0 : this.options.trimValues || FA.trim() === FA ? kA(FA, this.options.parseTagValue, this.options.numberParseOptions) : FA
            }
        }

        function RA(FA) {
            if (this.options.removeNSPrefix) {
                let OA = FA.split(":"),
                    X1 = FA.charAt(0) === "/" ? "/" : "";
                if (OA[0] === "xmlns") return "";
                OA.length === 2 && (FA = X1 + OA[1])
            }
            return FA
        }
        let EA = new RegExp(`([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`, "gm");

        function xA(FA, OA, X1) {
            if (this.options.ignoreAttributes !== !0 && typeof FA == "string") {
                let O1 = Z(FA, EA),
                    C1 = O1.length,
                    z1 = {};
                for (let Y0 = 0; Y0 < C1; Y0++) {
                    let Z0 = this.resolveNameSpace(O1[Y0][1]);
                    if (this.ignoreAttributesFn(Z0, OA)) continue;
                    let J0 = O1[Y0][4],
                        $Q = this.options.attributeNamePrefix + Z0;
                    if (Z0.length)
                        if (this.options.transformAttributeName && ($Q = this.options.transformAttributeName($Q)), $Q === "__proto__" && ($Q = "#__proto__"), J0 !== void 0) {
                            this.options.trimValues && (J0 = J0.trim()), J0 = this.replaceEntitiesValue(J0);
                            let yB = this.options.attributeValueProcessor(Z0, J0, OA);
                            z1[$Q] = yB == null ? J0 : typeof yB != typeof J0 || yB !== J0 ? yB : kA(J0, this.options.parseAttributeValue, this.options.numberParseOptions)
                        } else this.options.allowBooleanAttributes && (z1[$Q] = !0)
                }
                if (!Object.keys(z1).length) return;
                if (this.options.attributesGroupName) {
                    let Y0 = {};
                    return Y0[this.options.attributesGroupName] = z1, Y0
                }
                return z1
            }
        }
        let DA = function(FA) {
            FA = FA.replace(/\r\n?/g, `
`);
            let OA = new P("!xml"),
                X1 = OA,
                O1 = "",
                C1 = "";
            for (let z1 = 0; z1 < FA.length; z1++)
                if (FA[z1] === "<")
                    if (FA[z1 + 1] === "/") {
                        let Y0 = $A(FA, ">", z1, "Closing Tag is not closed."),
                            Z0 = FA.substring(z1 + 2, Y0).trim();
                        if (this.options.removeNSPrefix) {
                            let yB = Z0.indexOf(":");
                            yB !== -1 && (Z0 = Z0.substr(yB + 1))
                        }
                        this.options.transformTagName && (Z0 = this.options.transformTagName(Z0)), X1 && (O1 = this.saveTextToParentTag(O1, X1, C1));
                        let J0 = C1.substring(C1.lastIndexOf(".") + 1);
                        if (Z0 && this.options.unpairedTags.indexOf(Z0) !== -1) throw Error(`Unpaired tag can not be used as closing tag: </${Z0}>`);
                        let $Q = 0;
                        J0 && this.options.unpairedTags.indexOf(J0) !== -1 ? ($Q = C1.lastIndexOf(".", C1.lastIndexOf(".") - 1), this.tagsNodeStack.pop()) : $Q = C1.lastIndexOf("."), C1 = C1.substring(0, $Q), X1 = this.tagsNodeStack.pop(), O1 = "", z1 = Y0
                    } else if (FA[z1 + 1] === "?") {
                let Y0 = KA(FA, z1, !1, "?>");
                if (!Y0) throw Error("Pi Tag is not closed.");
                if (O1 = this.saveTextToParentTag(O1, X1, C1), this.options.ignoreDeclaration && Y0.tagName === "?xml" || this.options.ignorePiTags);
                else {
                    let Z0 = new P(Y0.tagName);
                    Z0.add(this.options.textNodeName, ""), Y0.tagName !== Y0.tagExp && Y0.attrExpPresent && (Z0[":@"] = this.buildAttributesMap(Y0.tagExp, C1, Y0.tagName)), this.addChild(X1, Z0, C1, z1)
                }
                z1 = Y0.closeIndex + 1
            } else if (FA.substr(z1 + 1, 3) === "!--") {
                let Y0 = $A(FA, "-->", z1 + 4, "Comment is not closed.");
                if (this.options.commentPropName) {
                    let Z0 = FA.substring(z1 + 4, Y0 - 2);
                    O1 = this.saveTextToParentTag(O1, X1, C1), X1.add(this.options.commentPropName, [{
                        [this.options.textNodeName]: Z0
                    }])
                }
                z1 = Y0
            } else if (FA.substr(z1 + 1, 2) === "!D") {
                let Y0 = b(FA, z1);
                this.docTypeEntities = Y0.entities, z1 = Y0.i
            } else if (FA.substr(z1 + 1, 2) === "![") {
                let Y0 = $A(FA, "]]>", z1, "CDATA is not closed.") - 2,
                    Z0 = FA.substring(z1 + 9, Y0);
                O1 = this.saveTextToParentTag(O1, X1, C1);
                let J0 = this.parseTextData(Z0, X1.tagname, C1, !0, !1, !0, !0);
                J0 == null && (J0 = ""), this.options.cdataPropName ? X1.add(this.options.cdataPropName, [{
                    [this.options.textNodeName]: Z0
                }]) : X1.add(this.options.textNodeName, J0), z1 = Y0 + 2
            } else {
                let Y0 = KA(FA, z1, this.options.removeNSPrefix),
                    Z0 = Y0.tagName,
                    J0 = Y0.rawTagName,
                    $Q = Y0.tagExp,
                    yB = Y0.attrExpPresent,
                    QB = Y0.closeIndex;
                this.options.transformTagName && (Z0 = this.options.transformTagName(Z0)), X1 && O1 && X1.tagname !== "!xml" && (O1 = this.saveTextToParentTag(O1, X1, C1, !1));
                let R2 = X1;
                R2 && this.options.unpairedTags.indexOf(R2.tagname) !== -1 && (X1 = this.tagsNodeStack.pop(), C1 = C1.substring(0, C1.lastIndexOf("."))), Z0 !== OA.tagname && (C1 += C1 ? "." + Z0 : Z0);
                let B2 = z1;
                if (this.isItStopNode(this.options.stopNodes, C1, Z0)) {
                    let L0 = "";
                    if ($Q.length > 0 && $Q.lastIndexOf("/") === $Q.length - 1) Z0[Z0.length - 1] === "/" ? (Z0 = Z0.substr(0, Z0.length - 1), C1 = C1.substr(0, C1.length - 1), $Q = Z0) : $Q = $Q.substr(0, $Q.length - 1), z1 = Y0.closeIndex;
                    else if (this.options.unpairedTags.indexOf(Z0) !== -1) z1 = Y0.closeIndex;
                    else {
                        let U0 = this.readStopNodeData(FA, J0, QB + 1);
                        if (!U0) throw Error(`Unexpected end of ${J0}`);
                        z1 = U0.i, L0 = U0.tagContent
                    }
                    let S0 = new P(Z0);
                    Z0 !== $Q && yB && (S0[":@"] = this.buildAttributesMap($Q, C1, Z0)), L0 && (L0 = this.parseTextData(L0, Z0, C1, !0, yB, !0, !0)), C1 = C1.substr(0, C1.lastIndexOf(".")), S0.add(this.options.textNodeName, L0), this.addChild(X1, S0, C1, B2)
                } else {
                    if ($Q.length > 0 && $Q.lastIndexOf("/") === $Q.length - 1) {
                        Z0[Z0.length - 1] === "/" ? (Z0 = Z0.substr(0, Z0.length - 1), C1 = C1.substr(0, C1.length - 1), $Q = Z0) : $Q = $Q.substr(0, $Q.length - 1), this.options.transformTagName && (Z0 = this.options.transformTagName(Z0));
                        let L0 = new P(Z0);
                        Z0 !== $Q && yB && (L0[":@"] = this.buildAttributesMap($Q, C1, Z0)), this.addChild(X1, L0, C1, B2), C1 = C1.substr(0, C1.lastIndexOf("."))
                    } else {
                        let L0 = new P(Z0);
                        this.tagsNodeStack.push(X1), Z0 !== $Q && yB && (L0[":@"] = this.buildAttributesMap($Q, C1, Z0)), this.addChild(X1, L0, C1, B2), X1 = L0
                    }
                    O1 = "", z1 = QB
                }
            } else O1 += FA[z1];
            return OA.child
        };

        function mA(FA, OA, X1, O1) {
            this.options.captureMetaData || (O1 = void 0);
            let C1 = this.options.updateTag(OA.tagname, X1, OA[":@"]);
            C1 === !1 || (typeof C1 == "string" ? (OA.tagname = C1, FA.addChild(OA, O1)) : FA.addChild(OA, O1))
        }
        let AA = function(FA) {
            if (this.options.processEntities) {
                for (let OA in this.docTypeEntities) {
                    let X1 = this.docTypeEntities[OA];
                    FA = FA.replace(X1.regx, X1.val)
                }
                for (let OA in this.lastEntities) {
                    let X1 = this.lastEntities[OA];
                    FA = FA.replace(X1.regex, X1.val)
                }
                if (this.options.htmlEntities)
                    for (let OA in this.htmlEntities) {
                        let X1 = this.htmlEntities[OA];
                        FA = FA.replace(X1.regex, X1.val)
                    }
                FA = FA.replace(this.ampEntity.regex, this.ampEntity.val)
            }
            return FA
        };

        function WA(FA, OA, X1, O1) {
            return FA && (O1 === void 0 && (O1 = OA.child.length === 0), (FA = this.parseTextData(FA, OA.tagname, X1, !1, !!OA[":@"] && Object.keys(OA[":@"]).length !== 0, O1)) !== void 0 && FA !== "" && OA.add(this.options.textNodeName, FA), FA = ""), FA
        }

        function qA(FA, OA, X1) {
            let O1 = "*." + X1;
            for (let C1 in FA) {
                let z1 = FA[C1];
                if (O1 === z1 || OA === z1) return !0
            }
            return !1
        }

        function $A(FA, OA, X1, O1) {
            let C1 = FA.indexOf(OA, X1);
            if (C1 === -1) throw Error(O1);
            return C1 + OA.length - 1
        }

        function KA(FA, OA, X1, O1 = ">") {
            let C1 = function(QB, R2, B2 = ">") {
                let L0, S0 = "";
                for (let U0 = R2; U0 < QB.length; U0++) {
                    let iQ = QB[U0];
                    if (L0) iQ === L0 && (L0 = "");
                    else if (iQ === '"' || iQ === "'") L0 = iQ;
                    else if (iQ === B2[0]) {
                        if (!B2[1]) return {
                            data: S0,
                            index: U0
                        };
                        if (QB[U0 + 1] === B2[1]) return {
                            data: S0,
                            index: U0
                        }
                    } else iQ === "\t" && (iQ = " ");
                    S0 += iQ
                }
            }(FA, OA + 1, O1);
            if (!C1) return;
            let {
                data: z1,
                index: Y0
            } = C1, Z0 = z1.search(/\s/), J0 = z1, $Q = !0;
            Z0 !== -1 && (J0 = z1.substring(0, Z0), z1 = z1.substring(Z0 + 1).trimStart());
            let yB = J0;
            if (X1) {
                let QB = J0.indexOf(":");
                QB !== -1 && (J0 = J0.substr(QB + 1), $Q = J0 !== C1.data.substr(QB + 1))
            }
            return {
                tagName: J0,
                tagExp: z1,
                closeIndex: Y0,
                attrExpPresent: $Q,
                rawTagName: yB
            }
        }

        function CA(FA, OA, X1) {
            let O1 = X1,
                C1 = 1;
            for (; X1 < FA.length; X1++)
                if (FA[X1] === "<")
                    if (FA[X1 + 1] === "/") {
                        let z1 = $A(FA, ">", X1, `${OA} is not closed`);
                        if (FA.substring(X1 + 2, z1).trim() === OA && (C1--, C1 === 0)) return {
                            tagContent: FA.substring(O1, X1),
                            i: z1
                        };
                        X1 = z1
                    } else if (FA[X1 + 1] === "?") X1 = $A(FA, "?>", X1 + 1, "StopNode is not closed.");
            else if (FA.substr(X1 + 1, 3) === "!--") X1 = $A(FA, "-->", X1 + 3, "StopNode is not closed.");
            else if (FA.substr(X1 + 1, 2) === "![") X1 = $A(FA, "]]>", X1, "StopNode is not closed.") - 2;
            else {
                let z1 = KA(FA, X1, ">");
                z1 && ((z1 && z1.tagName) === OA && z1.tagExp[z1.tagExp.length - 1] !== "/" && C1++, X1 = z1.closeIndex)
            }
        }

        function kA(FA, OA, X1) {
            if (OA && typeof FA == "string") {
                let O1 = FA.trim();
                return O1 === "true" || O1 !== "false" && function(C1, z1 = {}) {
                    if (z1 = Object.assign({}, TA, z1), !C1 || typeof C1 != "string") return C1;
                    let Y0 = C1.trim();
                    if (z1.skipLike !== void 0 && z1.skipLike.test(Y0)) return C1;
                    if (C1 === "0") return 0;
                    if (z1.hex && e.test(Y0)) return function(J0) {
                        if (parseInt) return parseInt(J0, 16);
                        if (Number.parseInt) return Number.parseInt(J0, 16);
                        if (window && window.parseInt) return window.parseInt(J0, 16);
                        throw Error("parseInt, Number.parseInt, window.parseInt are not supported")
                    }(Y0);
                    if (Y0.search(/.+[eE].+/) !== -1) return function(J0, $Q, yB) {
                        if (!yB.eNotation) return J0;
                        let QB = $Q.match(wA);
                        if (QB) {
                            let R2 = QB[1] || "",
                                B2 = QB[3].indexOf("e") === -1 ? "E" : "e",
                                L0 = QB[2],
                                S0 = R2 ? J0[L0.length + 1] === B2 : J0[L0.length] === B2;
                            return L0.length > 1 && S0 ? J0 : L0.length !== 1 || !QB[3].startsWith(`.${B2}`) && QB[3][0] !== B2 ? yB.leadingZeros && !S0 ? ($Q = (QB[1] || "") + QB[3], Number($Q)) : J0 : Number($Q)
                        }
                        return J0
                    }(C1, Y0, z1);
                    {
                        let J0 = QA.exec(Y0);
                        if (J0) {
                            let $Q = J0[1] || "",
                                yB = J0[2],
                                QB = (Z0 = J0[3]) && Z0.indexOf(".") !== -1 ? ((Z0 = Z0.replace(/0+$/, "")) === "." ? Z0 = "0" : Z0[0] === "." ? Z0 = "0" + Z0 : Z0[Z0.length - 1] === "." && (Z0 = Z0.substring(0, Z0.length - 1)), Z0) : Z0,
                                R2 = $Q ? C1[yB.length + 1] === "." : C1[yB.length] === ".";
                            if (!z1.leadingZeros && (yB.length > 1 || yB.length === 1 && !R2)) return C1;
                            {
                                let B2 = Number(Y0),
                                    L0 = String(B2);
                                if (B2 === 0 || B2 === -0) return B2;
                                if (L0.search(/[eE]/) !== -1) return z1.eNotation ? B2 : C1;
                                if (Y0.indexOf(".") !== -1) return L0 === "0" || L0 === QB || L0 === `${$Q}${QB}` ? B2 : C1;
                                let S0 = yB ? QB : Y0;
                                return yB ? S0 === L0 || $Q + S0 === L0 ? B2 : C1 : S0 === L0 || S0 === $Q + L0 ? B2 : C1
                            }
                        }
                        return C1
                    }
                    var Z0
                }(FA, X1)
            }
            return FA !== void 0 ? FA : ""
        }
        let fA = P.getMetaDataSymbol();

        function Q1(FA, OA) {
            return W1(FA, OA)
        }

        function W1(FA, OA, X1) {
            let O1, C1 = {};
            for (let z1 = 0; z1 < FA.length; z1++) {
                let Y0 = FA[z1],
                    Z0 = MA(Y0),
                    J0 = "";
                if (J0 = X1 === void 0 ? Z0 : X1 + "." + Z0, Z0 === OA.textNodeName) O1 === void 0 ? O1 = Y0[Z0] : O1 += "" + Y0[Z0];
                else {
                    if (Z0 === void 0) continue;
                    if (Y0[Z0]) {
                        let $Q = W1(Y0[Z0], OA, J0),
                            yB = m1($Q, OA);
                        Y0[fA] !== void 0 && ($Q[fA] = Y0[fA]), Y0[":@"] ? tA($Q, Y0[":@"], J0, OA) : Object.keys($Q).length !== 1 || $Q[OA.textNodeName] === void 0 || OA.alwaysCreateTextNode ? Object.keys($Q).length === 0 && (OA.alwaysCreateTextNode ? $Q[OA.textNodeName] = "" : $Q = "") : $Q = $Q[OA.textNodeName], C1[Z0] !== void 0 && C1.hasOwnProperty(Z0) ? (Array.isArray(C1[Z0]) || (C1[Z0] = [C1[Z0]]), C1[Z0].push($Q)) : OA.isArray(Z0, J0, yB) ? C1[Z0] = [$Q] : C1[Z0] = $Q
                    }
                }
            }
            return typeof O1 == "string" ? O1.length > 0 && (C1[OA.textNodeName] = O1) : O1 !== void 0 && (C1[OA.textNodeName] = O1), C1
        }

        function MA(FA) {
            let OA = Object.keys(FA);
            for (let X1 = 0; X1 < OA.length; X1++) {
                let O1 = OA[X1];
                if (O1 !== ":@") return O1
            }
        }

        function tA(FA, OA, X1, O1) {
            if (OA) {
                let C1 = Object.keys(OA),
                    z1 = C1.length;
                for (let Y0 = 0; Y0 < z1; Y0++) {
                    let Z0 = C1[Y0];
                    O1.isArray(Z0, X1 + "." + Z0, !0, !0) ? FA[Z0] = [OA[Z0]] : FA[Z0] = OA[Z0]
                }
            }
        }

        function m1(FA, OA) {
            let {
                textNodeName: X1
            } = OA, O1 = Object.keys(FA).length;
            return O1 === 0 || !(O1 !== 1 || !FA[X1] && typeof FA[X1] != "boolean" && FA[X1] !== 0)
        }
        class _1 {
            constructor(FA) {
                this.externalEntities = {}, this.options = function(OA) {
                    return Object.assign({}, R, OA)
                }(FA)
            }
            parse(FA, OA) {
                if (typeof FA == "string");
                else {
                    if (!FA.toString) throw Error("XML data is accepted in String or Bytes[] form.");
                    FA = FA.toString()
                }
                if (OA) {
                    OA === !0 && (OA = {});
                    let C1 = X(FA, OA);
                    if (C1 !== !0) throw Error(`${C1.err.msg}:${C1.err.line}:${C1.err.col}`)
                }
                let X1 = new SA(this.options);
                X1.addExternalEntities(this.externalEntities);
                let O1 = X1.parseXml(FA);
                return this.options.preserveOrder || O1 === void 0 ? O1 : Q1(O1, this.options)
            }
            addEntity(FA, OA) {
                if (OA.indexOf("&") !== -1) throw Error("Entity value can't have '&'");
                if (FA.indexOf("&") !== -1 || FA.indexOf(";") !== -1) throw Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
                if (OA === "&") throw Error("An entity with value '&' is not permitted");
                this.externalEntities[FA] = OA
            }
            static getMetaDataSymbol() {
                return P.getMetaDataSymbol()
            }
        }

        function H0(FA, OA) {
            let X1 = "";
            return OA.format && OA.indentBy.length > 0 && (X1 = `
`), AQ(FA, OA, "", X1)
        }

        function AQ(FA, OA, X1, O1) {
            let C1 = "",
                z1 = !1;
            for (let Y0 = 0; Y0 < FA.length; Y0++) {
                let Z0 = FA[Y0],
                    J0 = l0(Z0);
                if (J0 === void 0) continue;
                let $Q = "";
                if ($Q = X1.length === 0 ? J0 : `${X1}.${J0}`, J0 === OA.textNodeName) {
                    let B2 = Z0[J0];
                    k1($Q, OA) || (B2 = OA.tagValueProcessor(J0, B2), B2 = MQ(B2, OA)), z1 && (C1 += O1), C1 += B2, z1 = !1;
                    continue
                }
                if (J0 === OA.cdataPropName) {
                    z1 && (C1 += O1), C1 += `<![CDATA[${Z0[J0][0][OA.textNodeName]}]]>`, z1 = !1;
                    continue
                }
                if (J0 === OA.commentPropName) {
                    C1 += O1 + `<!--${Z0[J0][0][OA.textNodeName]}-->`, z1 = !0;
                    continue
                }
                if (J0[0] === "?") {
                    let B2 = XQ(Z0[":@"], OA),
                        L0 = J0 === "?xml" ? "" : O1,
                        S0 = Z0[J0][0][OA.textNodeName];
                    S0 = S0.length !== 0 ? " " + S0 : "", C1 += L0 + `<${J0}${S0}${B2}?>`, z1 = !0;
                    continue
                }
                let yB = O1;
                yB !== "" && (yB += OA.indentBy);
                let QB = O1 + `<${J0}${XQ(Z0[":@"],OA)}`,
                    R2 = AQ(Z0[J0], OA, $Q, yB);
                OA.unpairedTags.indexOf(J0) !== -1 ? OA.suppressUnpairedNode ? C1 += QB + ">" : C1 += QB + "/>" : R2 && R2.length !== 0 || !OA.suppressEmptyNode ? R2 && R2.endsWith(">") ? C1 += QB + `>${R2}${O1}</${J0}>` : (C1 += QB + ">", R2 && O1 !== "" && (R2.includes("/>") || R2.includes("</")) ? C1 += O1 + OA.indentBy + R2 + O1 : C1 += R2, C1 += `</${J0}>`) : C1 += QB + "/>", z1 = !0
            }
            return C1
        }

        function l0(FA) {
            let OA = Object.keys(FA);
            for (let X1 = 0; X1 < OA.length; X1++) {
                let O1 = OA[X1];
                if (FA.hasOwnProperty(O1) && O1 !== ":@") return O1
            }
        }

        function XQ(FA, OA) {
            let X1 = "";
            if (FA && !OA.ignoreAttributes)
                for (let O1 in FA) {
                    if (!FA.hasOwnProperty(O1)) continue;
                    let C1 = OA.attributeValueProcessor(O1, FA[O1]);
                    C1 = MQ(C1, OA), C1 === !0 && OA.suppressBooleanAttributes ? X1 += ` ${O1.substr(OA.attributeNamePrefix.length)}` : X1 += ` ${O1.substr(OA.attributeNamePrefix.length)}="${C1}"`
                }
            return X1
        }

        function k1(FA, OA) {
            let X1 = (FA = FA.substr(0, FA.length - OA.textNodeName.length - 1)).substr(FA.lastIndexOf(".") + 1);
            for (let O1 in OA.stopNodes)
                if (OA.stopNodes[O1] === FA || OA.stopNodes[O1] === "*." + X1) return !0;
            return !1
        }

        function MQ(FA, OA) {
            if (FA && FA.length > 0 && OA.processEntities)
                for (let X1 = 0; X1 < OA.entities.length; X1++) {
                    let O1 = OA.entities[X1];
                    FA = FA.replace(O1.regex, O1.val)
                }
            return FA
        }
        let F1 = {
            attributeNamePrefix: "@_",
            attributesGroupName: !1,
            textNodeName: "#text",
            ignoreAttributes: !0,
            cdataPropName: !1,
            format: !1,
            indentBy: "  ",
            suppressEmptyNode: !1,
            suppressUnpairedNode: !0,
            suppressBooleanAttributes: !0,
            tagValueProcessor: function(FA, OA) {
                return OA
            },
            attributeValueProcessor: function(FA, OA) {
                return OA
            },
            preserveOrder: !1,
            commentPropName: !1,
            unpairedTags: [],
            entities: [{
                regex: new RegExp("&", "g"),
                val: "&amp;"
            }, {
                regex: new RegExp(">", "g"),
                val: "&gt;"
            }, {
                regex: new RegExp("<", "g"),
                val: "&lt;"
            }, {
                regex: new RegExp("'", "g"),
                val: "&apos;"
            }, {
                regex: new RegExp('"', "g"),
                val: "&quot;"
            }],
            processEntities: !0,
            stopNodes: [],
            oneListGroup: !1
        };

        function $1(FA) {
            this.options = Object.assign({}, F1, FA), this.options.ignoreAttributes === !0 || this.options.attributesGroupName ? this.isAttribute = function() {
                return !1
            } : (this.ignoreAttributesFn = zA(this.options.ignoreAttributes), this.attrPrefixLen = this.options.attributeNamePrefix.length, this.isAttribute = m0), this.processTextOrObjNode = a1, this.options.format ? (this.indentate = z0, this.tagEndChar = `>
`, this.newLine = `
`) : (this.indentate = function() {
                return ""
            }, this.tagEndChar = ">", this.newLine = "")
        }

        function a1(FA, OA, X1, O1) {
            let C1 = this.j2x(FA, X1 + 1, O1.concat(OA));
            return FA[this.options.textNodeName] !== void 0 && Object.keys(FA).length === 1 ? this.buildTextValNode(FA[this.options.textNodeName], OA, C1.attrStr, X1) : this.buildObjectNode(C1.val, OA, C1.attrStr, X1)
        }

        function z0(FA) {
            return this.options.indentBy.repeat(FA)
        }

        function m0(FA) {
            return !(!FA.startsWith(this.options.attributeNamePrefix) || FA === this.options.textNodeName) && FA.substr(this.attrPrefixLen)
        }
        $1.prototype.build = function(FA) {
            return this.options.preserveOrder ? H0(FA, this.options) : (Array.isArray(FA) && this.options.arrayNodeName && this.options.arrayNodeName.length > 1 && (FA = {
                [this.options.arrayNodeName]: FA
            }), this.j2x(FA, 0, []).val)
        }, $1.prototype.j2x = function(FA, OA, X1) {
            let O1 = "",
                C1 = "",
                z1 = X1.join(".");
            for (let Y0 in FA)
                if (Object.prototype.hasOwnProperty.call(FA, Y0))
                    if (FA[Y0] === void 0) this.isAttribute(Y0) && (C1 += "");
                    else if (FA[Y0] === null) this.isAttribute(Y0) || Y0 === this.options.cdataPropName ? C1 += "" : Y0[0] === "?" ? C1 += this.indentate(OA) + "<" + Y0 + "?" + this.tagEndChar : C1 += this.indentate(OA) + "<" + Y0 + "/" + this.tagEndChar;
            else if (FA[Y0] instanceof Date) C1 += this.buildTextValNode(FA[Y0], Y0, "", OA);
            else if (typeof FA[Y0] != "object") {
                let Z0 = this.isAttribute(Y0);
                if (Z0 && !this.ignoreAttributesFn(Z0, z1)) O1 += this.buildAttrPairStr(Z0, "" + FA[Y0]);
                else if (!Z0)
                    if (Y0 === this.options.textNodeName) {
                        let J0 = this.options.tagValueProcessor(Y0, "" + FA[Y0]);
                        C1 += this.replaceEntitiesValue(J0)
                    } else C1 += this.buildTextValNode(FA[Y0], Y0, "", OA)
            } else if (Array.isArray(FA[Y0])) {
                let Z0 = FA[Y0].length,
                    J0 = "",
                    $Q = "";
                for (let yB = 0; yB < Z0; yB++) {
                    let QB = FA[Y0][yB];
                    if (QB === void 0);
                    else if (QB === null) Y0[0] === "?" ? C1 += this.indentate(OA) + "<" + Y0 + "?" + this.tagEndChar : C1 += this.indentate(OA) + "<" + Y0 + "/" + this.tagEndChar;
                    else if (typeof QB == "object")
                        if (this.options.oneListGroup) {
                            let R2 = this.j2x(QB, OA + 1, X1.concat(Y0));
                            J0 += R2.val, this.options.attributesGroupName && QB.hasOwnProperty(this.options.attributesGroupName) && ($Q += R2.attrStr)
                        } else J0 += this.processTextOrObjNode(QB, Y0, OA, X1);
                    else if (this.options.oneListGroup) {
                        let R2 = this.options.tagValueProcessor(Y0, QB);
                        R2 = this.replaceEntitiesValue(R2), J0 += R2
                    } else J0 += this.buildTextValNode(QB, Y0, "", OA)
                }
                this.options.oneListGroup && (J0 = this.buildObjectNode(J0, Y0, $Q, OA)), C1 += J0
            } else if (this.options.attributesGroupName && Y0 === this.options.attributesGroupName) {
                let Z0 = Object.keys(FA[Y0]),
                    J0 = Z0.length;
                for (let $Q = 0; $Q < J0; $Q++) O1 += this.buildAttrPairStr(Z0[$Q], "" + FA[Y0][Z0[$Q]])
            } else C1 += this.processTextOrObjNode(FA[Y0], Y0, OA, X1);
            return {
                attrStr: O1,
                val: C1
            }
        }, $1.prototype.buildAttrPairStr = function(FA, OA) {
            return OA = this.options.attributeValueProcessor(FA, "" + OA), OA = this.replaceEntitiesValue(OA), this.options.suppressBooleanAttributes && OA === "true" ? " " + FA : " " + FA + '="' + OA + '"'
        }, $1.prototype.buildObjectNode = function(FA, OA, X1, O1) {
            if (FA === "") return OA[0] === "?" ? this.indentate(O1) + "<" + OA + X1 + "?" + this.tagEndChar : this.indentate(O1) + "<" + OA + X1 + this.closeTag(OA) + this.tagEndChar;
            {
                let C1 = "</" + OA + this.tagEndChar,
                    z1 = "";
                return OA[0] === "?" && (z1 = "?", C1 = ""), !X1 && X1 !== "" || FA.indexOf("<") !== -1 ? this.options.commentPropName !== !1 && OA === this.options.commentPropName && z1.length === 0 ? this.indentate(O1) + `<!--${FA}-->` + this.newLine : this.indentate(O1) + "<" + OA + X1 + z1 + this.tagEndChar + FA + this.indentate(O1) + C1 : this.indentate(O1) + "<" + OA + X1 + z1 + ">" + FA + C1
            }
        }, $1.prototype.closeTag = function(FA) {
            let OA = "";
            return this.options.unpairedTags.indexOf(FA) !== -1 ? this.options.suppressUnpairedNode || (OA = "/") : OA = this.options.suppressEmptyNode ? "/" : `></${FA}`, OA
        }, $1.prototype.buildTextValNode = function(FA, OA, X1, O1) {
            if (this.options.cdataPropName !== !1 && OA === this.options.cdataPropName) return this.indentate(O1) + `<![CDATA[${FA}]]>` + this.newLine;
            if (this.options.commentPropName !== !1 && OA === this.options.commentPropName) return this.indentate(O1) + `<!--${FA}-->` + this.newLine;
            if (OA[0] === "?") return this.indentate(O1) + "<" + OA + X1 + "?" + this.tagEndChar;
            {
                let C1 = this.options.tagValueProcessor(OA, FA);
                return C1 = this.replaceEntitiesValue(C1), C1 === "" ? this.indentate(O1) + "<" + OA + X1 + this.closeTag(OA) + this.tagEndChar : this.indentate(O1) + "<" + OA + X1 + ">" + C1 + "</" + OA + this.tagEndChar
            }
        }, $1.prototype.replaceEntitiesValue = function(FA) {
            if (FA && FA.length > 0 && this.options.processEntities)
                for (let OA = 0; OA < this.options.entities.length; OA++) {
                    let X1 = this.options.entities[OA];
                    FA = FA.replace(X1.regex, X1.val)
                }
            return FA
        };
        let j0 = {
            validate: X
        };
        ZCQ.exports = Q
    })()
});
