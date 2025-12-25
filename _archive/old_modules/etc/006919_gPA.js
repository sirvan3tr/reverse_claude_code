var gPA = U((lXZ, R72) => {
    var Z75 = w72(),
        wZ = D71(),
        R2A = N72(),
        OQ = F71(),
        T1 = wZ.CODE_POINTS,
        O2A = wZ.CODE_POINT_SEQUENCES,
        Y75 = {
            128: 8364,
            130: 8218,
            131: 402,
            132: 8222,
            133: 8230,
            134: 8224,
            135: 8225,
            136: 710,
            137: 8240,
            138: 352,
            139: 8249,
            140: 338,
            142: 381,
            145: 8216,
            146: 8217,
            147: 8220,
            148: 8221,
            149: 8226,
            150: 8211,
            151: 8212,
            152: 732,
            153: 8482,
            154: 353,
            155: 8250,
            156: 339,
            158: 382,
            159: 376
        };

    function IJ(A) {
        return A === T1.SPACE || A === T1.LINE_FEED || A === T1.TABULATION || A === T1.FORM_FEED
    }

    function hPA(A) {
        return A >= T1.DIGIT_0 && A <= T1.DIGIT_9
    }

    function TP(A) {
        return A >= T1.LATIN_CAPITAL_A && A <= T1.LATIN_CAPITAL_Z
    }

    function M2A(A) {
        return A >= T1.LATIN_SMALL_A && A <= T1.LATIN_SMALL_Z
    }

    function Uo(A) {
        return M2A(A) || TP(A)
    }

    function AY0(A) {
        return Uo(A) || hPA(A)
    }

    function O72(A) {
        return A >= T1.LATIN_CAPITAL_A && A <= T1.LATIN_CAPITAL_F
    }

    function M72(A) {
        return A >= T1.LATIN_SMALL_A && A <= T1.LATIN_SMALL_F
    }

    function J75(A) {
        return hPA(A) || O72(A) || M72(A)
    }

    function E71(A) {
        return A + 32
    }

    function NI(A) {
        if (A <= 65535) return String.fromCharCode(A);
        return A -= 65536, String.fromCharCode(A >>> 10 & 1023 | 55296) + String.fromCharCode(56320 | A & 1023)
    }

    function $o(A) {
        return String.fromCharCode(E71(A))
    }

    function L72(A, Q) {
        let B = R2A[++A],
            G = ++A,
            Z = G + B - 1;
        while (G <= Z) {
            let Y = G + Z >>> 1,
                J = R2A[Y];
            if (J < Q) G = Y + 1;
            else if (J > Q) Z = Y - 1;
            else return R2A[Y + B]
        }
        return -1
    }
    class xY {
        constructor() {
            this.preprocessor = new Z75, this.tokenQueue = [], this.allowCDATA = !1, this.state = "DATA_STATE", this.returnState = "", this.charRefCode = -1, this.tempBuff = [], this.lastStartTagName = "", this.consumedAfterSnapshot = -1, this.active = !1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = null
        }
        _err() {}
        _errOnNextCodePoint(A) {
            this._consume(), this._err(A), this._unconsume()
        }
        getNextToken() {
            while (!this.tokenQueue.length && this.active) {
                this.consumedAfterSnapshot = 0;
                let A = this._consume();
                if (!this._ensureHibernation()) this[this.state](A)
            }
            return this.tokenQueue.shift()
        }
        write(A, Q) {
            this.active = !0, this.preprocessor.write(A, Q)
        }
        insertHtmlAtCurrentPos(A) {
            this.active = !0, this.preprocessor.insertHtmlAtCurrentPos(A)
        }
        _ensureHibernation() {
            if (this.preprocessor.endOfChunkHit) {
                for (; this.consumedAfterSnapshot > 0; this.consumedAfterSnapshot--) this.preprocessor.retreat();
                return this.active = !1, this.tokenQueue.push({
                    type: xY.HIBERNATION_TOKEN
                }), !0
            }
            return !1
        }
        _consume() {
            return this.consumedAfterSnapshot++, this.preprocessor.advance()
        }
        _unconsume() {
            this.consumedAfterSnapshot--, this.preprocessor.retreat()
        }
        _reconsumeInState(A) {
            this.state = A, this._unconsume()
        }
        _consumeSequenceIfMatch(A, Q, B) {
            let G = 0,
                Z = !0,
                Y = A.length,
                J = 0,
                X = Q,
                I = void 0;
            for (; J < Y; J++) {
                if (J > 0) X = this._consume(), G++;
                if (X === T1.EOF) {
                    Z = !1;
                    break
                }
                if (I = A[J], X !== I && (B || X !== E71(I))) {
                    Z = !1;
                    break
                }
            }
            if (!Z)
                while (G--) this._unconsume();
            return Z
        }
        _isTempBufferEqualToScriptString() {
            if (this.tempBuff.length !== O2A.SCRIPT_STRING.length) return !1;
            for (let A = 0; A < this.tempBuff.length; A++)
                if (this.tempBuff[A] !== O2A.SCRIPT_STRING[A]) return !1;
            return !0
        }
        _createStartTagToken() {
            this.currentToken = {
                type: xY.START_TAG_TOKEN,
                tagName: "",
                selfClosing: !1,
                ackSelfClosing: !1,
                attrs: []
            }
        }
        _createEndTagToken() {
            this.currentToken = {
                type: xY.END_TAG_TOKEN,
                tagName: "",
                selfClosing: !1,
                attrs: []
            }
        }
        _createCommentToken() {
            this.currentToken = {
                type: xY.COMMENT_TOKEN,
                data: ""
            }
        }
        _createDoctypeToken(A) {
            this.currentToken = {
                type: xY.DOCTYPE_TOKEN,
                name: A,
                forceQuirks: !1,
                publicId: null,
                systemId: null
            }
        }
        _createCharacterToken(A, Q) {
            this.currentCharacterToken = {
                type: A,
                chars: Q
            }
        }
        _createEOFToken() {
            this.currentToken = {
                type: xY.EOF_TOKEN
            }
        }
        _createAttr(A) {
            this.currentAttr = {
                name: A,
                value: ""
            }
        }
        _leaveAttrName(A) {
            if (xY.getTokenAttr(this.currentToken, this.currentAttr.name) === null) this.currentToken.attrs.push(this.currentAttr);
            else this._err(OQ.duplicateAttribute);
            this.state = A
        }
        _leaveAttrValue(A) {
            this.state = A
        }
        _emitCurrentToken() {
            this._emitCurrentCharacterToken();
            let A = this.currentToken;
            if (this.currentToken = null, A.type === xY.START_TAG_TOKEN) this.lastStartTagName = A.tagName;
            else if (A.type === xY.END_TAG_TOKEN) {
                if (A.attrs.length > 0) this._err(OQ.endTagWithAttributes);
                if (A.selfClosing) this._err(OQ.endTagWithTrailingSolidus)
            }
            this.tokenQueue.push(A)
        }
        _emitCurrentCharacterToken() {
            if (this.currentCharacterToken) this.tokenQueue.push(this.currentCharacterToken), this.currentCharacterToken = null
        }
        _emitEOFToken() {
            this._createEOFToken(), this._emitCurrentToken()
        }
        _appendCharToCurrentCharacterToken(A, Q) {
            if (this.currentCharacterToken && this.currentCharacterToken.type !== A) this._emitCurrentCharacterToken();
            if (this.currentCharacterToken) this.currentCharacterToken.chars += Q;
            else this._createCharacterToken(A, Q)
        }
        _emitCodePoint(A) {
            let Q = xY.CHARACTER_TOKEN;
            if (IJ(A)) Q = xY.WHITESPACE_CHARACTER_TOKEN;
            else if (A === T1.NULL) Q = xY.NULL_CHARACTER_TOKEN;
            this._appendCharToCurrentCharacterToken(Q, NI(A))
        }
        _emitSeveralCodePoints(A) {
            for (let Q = 0; Q < A.length; Q++) this._emitCodePoint(A[Q])
        }
        _emitChars(A) {
            this._appendCharToCurrentCharacterToken(xY.CHARACTER_TOKEN, A)
        }
        _matchNamedCharacterReference(A) {
            let Q = null,
                B = 1,
                G = L72(0, A);
            this.tempBuff.push(A);
            while (G > -1) {
                let Z = R2A[G],
                    Y = Z < 7;
                if (Y && Z & 1) Q = Z & 2 ? [R2A[++G], R2A[++G]] : [R2A[++G]], B = 0;
                let X = this._consume();
                if (this.tempBuff.push(X), B++, X === T1.EOF) break;
                if (Y) G = Z & 4 ? L72(G, X) : -1;
                else G = X === Z ? ++G : -1
            }
            while (B--) this.tempBuff.pop(), this._unconsume();
            return Q
        }
        _isCharacterReferenceInAttribute() {
            return this.returnState === "ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE" || this.returnState === "ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE" || this.returnState === "ATTRIBUTE_VALUE_UNQUOTED_STATE"
        }
        _isCharacterReferenceAttributeQuirk(A) {
            if (!A && this._isCharacterReferenceInAttribute()) {
                let Q = this._consume();
                return this._unconsume(), Q === T1.EQUALS_SIGN || AY0(Q)
            }
            return !1
        }
        _flushCodePointsConsumedAsCharacterReference() {
            if (this._isCharacterReferenceInAttribute())
                for (let A = 0; A < this.tempBuff.length; A++) this.currentAttr.value += NI(this.tempBuff[A]);
            else this._emitSeveralCodePoints(this.tempBuff);
            this.tempBuff = []
        } ["DATA_STATE"](A) {
            if (this.preprocessor.dropParsedChunk(), A === T1.LESS_THAN_SIGN) this.state = "TAG_OPEN_STATE";
            else if (A === T1.AMPERSAND) this.returnState = "DATA_STATE", this.state = "CHARACTER_REFERENCE_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this._emitCodePoint(A);
            else if (A === T1.EOF) this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["RCDATA_STATE"](A) {
            if (this.preprocessor.dropParsedChunk(), A === T1.AMPERSAND) this.returnState = "RCDATA_STATE", this.state = "CHARACTER_REFERENCE_STATE";
            else if (A === T1.LESS_THAN_SIGN) this.state = "RCDATA_LESS_THAN_SIGN_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this._emitChars(wZ.REPLACEMENT_CHARACTER);
            else if (A === T1.EOF) this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["RAWTEXT_STATE"](A) {
            if (this.preprocessor.dropParsedChunk(), A === T1.LESS_THAN_SIGN) this.state = "RAWTEXT_LESS_THAN_SIGN_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this._emitChars(wZ.REPLACEMENT_CHARACTER);
            else if (A === T1.EOF) this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["SCRIPT_DATA_STATE"](A) {
            if (this.preprocessor.dropParsedChunk(), A === T1.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_LESS_THAN_SIGN_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this._emitChars(wZ.REPLACEMENT_CHARACTER);
            else if (A === T1.EOF) this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["PLAINTEXT_STATE"](A) {
            if (this.preprocessor.dropParsedChunk(), A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this._emitChars(wZ.REPLACEMENT_CHARACTER);
            else if (A === T1.EOF) this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["TAG_OPEN_STATE"](A) {
            if (A === T1.EXCLAMATION_MARK) this.state = "MARKUP_DECLARATION_OPEN_STATE";
            else if (A === T1.SOLIDUS) this.state = "END_TAG_OPEN_STATE";
            else if (Uo(A)) this._createStartTagToken(), this._reconsumeInState("TAG_NAME_STATE");
            else if (A === T1.QUESTION_MARK) this._err(OQ.unexpectedQuestionMarkInsteadOfTagName), this._createCommentToken(), this._reconsumeInState("BOGUS_COMMENT_STATE");
            else if (A === T1.EOF) this._err(OQ.eofBeforeTagName), this._emitChars("<"), this._emitEOFToken();
            else this._err(OQ.invalidFirstCharacterOfTagName), this._emitChars("<"), this._reconsumeInState("DATA_STATE")
        } ["END_TAG_OPEN_STATE"](A) {
            if (Uo(A)) this._createEndTagToken(), this._reconsumeInState("TAG_NAME_STATE");
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.missingEndTagName), this.state = "DATA_STATE";
            else if (A === T1.EOF) this._err(OQ.eofBeforeTagName), this._emitChars("</"), this._emitEOFToken();
            else this._err(OQ.invalidFirstCharacterOfTagName), this._createCommentToken(), this._reconsumeInState("BOGUS_COMMENT_STATE")
        } ["TAG_NAME_STATE"](A) {
            if (IJ(A)) this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
            else if (A === T1.SOLIDUS) this.state = "SELF_CLOSING_START_TAG_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (TP(A)) this.currentToken.tagName += $o(A);
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentToken.tagName += wZ.REPLACEMENT_CHARACTER;
            else if (A === T1.EOF) this._err(OQ.eofInTag), this._emitEOFToken();
            else this.currentToken.tagName += NI(A)
        } ["RCDATA_LESS_THAN_SIGN_STATE"](A) {
            if (A === T1.SOLIDUS) this.tempBuff = [], this.state = "RCDATA_END_TAG_OPEN_STATE";
            else this._emitChars("<"), this._reconsumeInState("RCDATA_STATE")
        } ["RCDATA_END_TAG_OPEN_STATE"](A) {
            if (Uo(A)) this._createEndTagToken(), this._reconsumeInState("RCDATA_END_TAG_NAME_STATE");
            else this._emitChars("</"), this._reconsumeInState("RCDATA_STATE")
        } ["RCDATA_END_TAG_NAME_STATE"](A) {
            if (TP(A)) this.currentToken.tagName += $o(A), this.tempBuff.push(A);
            else if (M2A(A)) this.currentToken.tagName += NI(A), this.tempBuff.push(A);
            else {
                if (this.lastStartTagName === this.currentToken.tagName) {
                    if (IJ(A)) {
                        this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
                        return
                    }
                    if (A === T1.SOLIDUS) {
                        this.state = "SELF_CLOSING_START_TAG_STATE";
                        return
                    }
                    if (A === T1.GREATER_THAN_SIGN) {
                        this.state = "DATA_STATE", this._emitCurrentToken();
                        return
                    }
                }
                this._emitChars("</"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState("RCDATA_STATE")
            }
        } ["RAWTEXT_LESS_THAN_SIGN_STATE"](A) {
            if (A === T1.SOLIDUS) this.tempBuff = [], this.state = "RAWTEXT_END_TAG_OPEN_STATE";
            else this._emitChars("<"), this._reconsumeInState("RAWTEXT_STATE")
        } ["RAWTEXT_END_TAG_OPEN_STATE"](A) {
            if (Uo(A)) this._createEndTagToken(), this._reconsumeInState("RAWTEXT_END_TAG_NAME_STATE");
            else this._emitChars("</"), this._reconsumeInState("RAWTEXT_STATE")
        } ["RAWTEXT_END_TAG_NAME_STATE"](A) {
            if (TP(A)) this.currentToken.tagName += $o(A), this.tempBuff.push(A);
            else if (M2A(A)) this.currentToken.tagName += NI(A), this.tempBuff.push(A);
            else {
                if (this.lastStartTagName === this.currentToken.tagName) {
                    if (IJ(A)) {
                        this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
                        return
                    }
                    if (A === T1.SOLIDUS) {
                        this.state = "SELF_CLOSING_START_TAG_STATE";
                        return
                    }
                    if (A === T1.GREATER_THAN_SIGN) {
                        this._emitCurrentToken(), this.state = "DATA_STATE";
                        return
                    }
                }
                this._emitChars("</"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState("RAWTEXT_STATE")
            }
        } ["SCRIPT_DATA_LESS_THAN_SIGN_STATE"](A) {
            if (A === T1.SOLIDUS) this.tempBuff = [], this.state = "SCRIPT_DATA_END_TAG_OPEN_STATE";
            else if (A === T1.EXCLAMATION_MARK) this.state = "SCRIPT_DATA_ESCAPE_START_STATE", this._emitChars("<!");
            else this._emitChars("<"), this._reconsumeInState("SCRIPT_DATA_STATE")
        } ["SCRIPT_DATA_END_TAG_OPEN_STATE"](A) {
            if (Uo(A)) this._createEndTagToken(), this._reconsumeInState("SCRIPT_DATA_END_TAG_NAME_STATE");
            else this._emitChars("</"), this._reconsumeInState("SCRIPT_DATA_STATE")
        } ["SCRIPT_DATA_END_TAG_NAME_STATE"](A) {
            if (TP(A)) this.currentToken.tagName += $o(A), this.tempBuff.push(A);
            else if (M2A(A)) this.currentToken.tagName += NI(A), this.tempBuff.push(A);
            else {
                if (this.lastStartTagName === this.currentToken.tagName) {
                    if (IJ(A)) {
                        this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
                        return
                    } else if (A === T1.SOLIDUS) {
                        this.state = "SELF_CLOSING_START_TAG_STATE";
                        return
                    } else if (A === T1.GREATER_THAN_SIGN) {
                        this._emitCurrentToken(), this.state = "DATA_STATE";
                        return
                    }
                }
                this._emitChars("</"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState("SCRIPT_DATA_STATE")
            }
        } ["SCRIPT_DATA_ESCAPE_START_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "SCRIPT_DATA_ESCAPE_START_DASH_STATE", this._emitChars("-");
            else this._reconsumeInState("SCRIPT_DATA_STATE")
        } ["SCRIPT_DATA_ESCAPE_START_DASH_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "SCRIPT_DATA_ESCAPED_DASH_DASH_STATE", this._emitChars("-");
            else this._reconsumeInState("SCRIPT_DATA_STATE")
        } ["SCRIPT_DATA_ESCAPED_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "SCRIPT_DATA_ESCAPED_DASH_STATE", this._emitChars("-");
            else if (A === T1.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this._emitChars(wZ.REPLACEMENT_CHARACTER);
            else if (A === T1.EOF) this._err(OQ.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["SCRIPT_DATA_ESCAPED_DASH_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "SCRIPT_DATA_ESCAPED_DASH_DASH_STATE", this._emitChars("-");
            else if (A === T1.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.state = "SCRIPT_DATA_ESCAPED_STATE", this._emitChars(wZ.REPLACEMENT_CHARACTER);
            else if (A === T1.EOF) this._err(OQ.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this.state = "SCRIPT_DATA_ESCAPED_STATE", this._emitCodePoint(A)
        } ["SCRIPT_DATA_ESCAPED_DASH_DASH_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this._emitChars("-");
            else if (A === T1.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this.state = "SCRIPT_DATA_STATE", this._emitChars(">");
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.state = "SCRIPT_DATA_ESCAPED_STATE", this._emitChars(wZ.REPLACEMENT_CHARACTER);
            else if (A === T1.EOF) this._err(OQ.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this.state = "SCRIPT_DATA_ESCAPED_STATE", this._emitCodePoint(A)
        } ["SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN_STATE"](A) {
            if (A === T1.SOLIDUS) this.tempBuff = [], this.state = "SCRIPT_DATA_ESCAPED_END_TAG_OPEN_STATE";
            else if (Uo(A)) this.tempBuff = [], this._emitChars("<"), this._reconsumeInState("SCRIPT_DATA_DOUBLE_ESCAPE_START_STATE");
            else this._emitChars("<"), this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE")
        } ["SCRIPT_DATA_ESCAPED_END_TAG_OPEN_STATE"](A) {
            if (Uo(A)) this._createEndTagToken(), this._reconsumeInState("SCRIPT_DATA_ESCAPED_END_TAG_NAME_STATE");
            else this._emitChars("</"), this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE")
        } ["SCRIPT_DATA_ESCAPED_END_TAG_NAME_STATE"](A) {
            if (TP(A)) this.currentToken.tagName += $o(A), this.tempBuff.push(A);
            else if (M2A(A)) this.currentToken.tagName += NI(A), this.tempBuff.push(A);
            else {
                if (this.lastStartTagName === this.currentToken.tagName) {
                    if (IJ(A)) {
                        this.state = "BEFORE_ATTRIBUTE_NAME_STATE";
                        return
                    }
                    if (A === T1.SOLIDUS) {
                        this.state = "SELF_CLOSING_START_TAG_STATE";
                        return
                    }
                    if (A === T1.GREATER_THAN_SIGN) {
                        this._emitCurrentToken(), this.state = "DATA_STATE";
                        return
                    }
                }
                this._emitChars("</"), this._emitSeveralCodePoints(this.tempBuff), this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE")
            }
        } ["SCRIPT_DATA_DOUBLE_ESCAPE_START_STATE"](A) {
            if (IJ(A) || A === T1.SOLIDUS || A === T1.GREATER_THAN_SIGN) this.state = this._isTempBufferEqualToScriptString() ? "SCRIPT_DATA_DOUBLE_ESCAPED_STATE" : "SCRIPT_DATA_ESCAPED_STATE", this._emitCodePoint(A);
            else if (TP(A)) this.tempBuff.push(E71(A)), this._emitCodePoint(A);
            else if (M2A(A)) this.tempBuff.push(A), this._emitCodePoint(A);
            else this._reconsumeInState("SCRIPT_DATA_ESCAPED_STATE")
        } ["SCRIPT_DATA_DOUBLE_ESCAPED_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_STATE", this._emitChars("-");
            else if (A === T1.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE", this._emitChars("<");
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this._emitChars(wZ.REPLACEMENT_CHARACTER);
            else if (A === T1.EOF) this._err(OQ.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["SCRIPT_DATA_DOUBLE_ESCAPED_DASH_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH_STATE", this._emitChars("-");
            else if (A === T1.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE", this._emitChars("<");
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE", this._emitChars(wZ.REPLACEMENT_CHARACTER);
            else if (A === T1.EOF) this._err(OQ.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE", this._emitCodePoint(A)
        } ["SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this._emitChars("-");
            else if (A === T1.LESS_THAN_SIGN) this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE", this._emitChars("<");
            else if (A === T1.GREATER_THAN_SIGN) this.state = "SCRIPT_DATA_STATE", this._emitChars(">");
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE", this._emitChars(wZ.REPLACEMENT_CHARACTER);
            else if (A === T1.EOF) this._err(OQ.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
            else this.state = "SCRIPT_DATA_DOUBLE_ESCAPED_STATE", this._emitCodePoint(A)
        } ["SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN_STATE"](A) {
            if (A === T1.SOLIDUS) this.tempBuff = [], this.state = "SCRIPT_DATA_DOUBLE_ESCAPE_END_STATE", this._emitChars("/");
            else this._reconsumeInState("SCRIPT_DATA_DOUBLE_ESCAPED_STATE")
        } ["SCRIPT_DATA_DOUBLE_ESCAPE_END_STATE"](A) {
            if (IJ(A) || A === T1.SOLIDUS || A === T1.GREATER_THAN_SIGN) this.state = this._isTempBufferEqualToScriptString() ? "SCRIPT_DATA_ESCAPED_STATE" : "SCRIPT_DATA_DOUBLE_ESCAPED_STATE", this._emitCodePoint(A);
            else if (TP(A)) this.tempBuff.push(E71(A)), this._emitCodePoint(A);
            else if (M2A(A)) this.tempBuff.push(A), this._emitCodePoint(A);
            else this._reconsumeInState("SCRIPT_DATA_DOUBLE_ESCAPED_STATE")
        } ["BEFORE_ATTRIBUTE_NAME_STATE"](A) {
            if (IJ(A)) return;
            if (A === T1.SOLIDUS || A === T1.GREATER_THAN_SIGN || A === T1.EOF) this._reconsumeInState("AFTER_ATTRIBUTE_NAME_STATE");
            else if (A === T1.EQUALS_SIGN) this._err(OQ.unexpectedEqualsSignBeforeAttributeName), this._createAttr("="), this.state = "ATTRIBUTE_NAME_STATE";
            else this._createAttr(""), this._reconsumeInState("ATTRIBUTE_NAME_STATE")
        } ["ATTRIBUTE_NAME_STATE"](A) {
            if (IJ(A) || A === T1.SOLIDUS || A === T1.GREATER_THAN_SIGN || A === T1.EOF) this._leaveAttrName("AFTER_ATTRIBUTE_NAME_STATE"), this._unconsume();
            else if (A === T1.EQUALS_SIGN) this._leaveAttrName("BEFORE_ATTRIBUTE_VALUE_STATE");
            else if (TP(A)) this.currentAttr.name += $o(A);
            else if (A === T1.QUOTATION_MARK || A === T1.APOSTROPHE || A === T1.LESS_THAN_SIGN) this._err(OQ.unexpectedCharacterInAttributeName), this.currentAttr.name += NI(A);
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentAttr.name += wZ.REPLACEMENT_CHARACTER;
            else this.currentAttr.name += NI(A)
        } ["AFTER_ATTRIBUTE_NAME_STATE"](A) {
            if (IJ(A)) return;
            if (A === T1.SOLIDUS) this.state = "SELF_CLOSING_START_TAG_STATE";
            else if (A === T1.EQUALS_SIGN) this.state = "BEFORE_ATTRIBUTE_VALUE_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EOF) this._err(OQ.eofInTag), this._emitEOFToken();
            else this._createAttr(""), this._reconsumeInState("ATTRIBUTE_NAME_STATE")
        } ["BEFORE_ATTRIBUTE_VALUE_STATE"](A) {
            if (IJ(A)) return;
            if (A === T1.QUOTATION_MARK) this.state = "ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE";
            else if (A === T1.APOSTROPHE) this.state = "ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.missingAttributeValue), this.state = "DATA_STATE", this._emitCurrentToken();
            else this._reconsumeInState("ATTRIBUTE_VALUE_UNQUOTED_STATE")
        } ["ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE"](A) {
            if (A === T1.QUOTATION_MARK) this.state = "AFTER_ATTRIBUTE_VALUE_QUOTED_STATE";
            else if (A === T1.AMPERSAND) this.returnState = "ATTRIBUTE_VALUE_DOUBLE_QUOTED_STATE", this.state = "CHARACTER_REFERENCE_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentAttr.value += wZ.REPLACEMENT_CHARACTER;
            else if (A === T1.EOF) this._err(OQ.eofInTag), this._emitEOFToken();
            else this.currentAttr.value += NI(A)
        } ["ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE"](A) {
            if (A === T1.APOSTROPHE) this.state = "AFTER_ATTRIBUTE_VALUE_QUOTED_STATE";
            else if (A === T1.AMPERSAND) this.returnState = "ATTRIBUTE_VALUE_SINGLE_QUOTED_STATE", this.state = "CHARACTER_REFERENCE_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentAttr.value += wZ.REPLACEMENT_CHARACTER;
            else if (A === T1.EOF) this._err(OQ.eofInTag), this._emitEOFToken();
            else this.currentAttr.value += NI(A)
        } ["ATTRIBUTE_VALUE_UNQUOTED_STATE"](A) {
            if (IJ(A)) this._leaveAttrValue("BEFORE_ATTRIBUTE_NAME_STATE");
            else if (A === T1.AMPERSAND) this.returnState = "ATTRIBUTE_VALUE_UNQUOTED_STATE", this.state = "CHARACTER_REFERENCE_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._leaveAttrValue("DATA_STATE"), this._emitCurrentToken();
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentAttr.value += wZ.REPLACEMENT_CHARACTER;
            else if (A === T1.QUOTATION_MARK || A === T1.APOSTROPHE || A === T1.LESS_THAN_SIGN || A === T1.EQUALS_SIGN || A === T1.GRAVE_ACCENT) this._err(OQ.unexpectedCharacterInUnquotedAttributeValue), this.currentAttr.value += NI(A);
            else if (A === T1.EOF) this._err(OQ.eofInTag), this._emitEOFToken();
            else this.currentAttr.value += NI(A)
        } ["AFTER_ATTRIBUTE_VALUE_QUOTED_STATE"](A) {
            if (IJ(A)) this._leaveAttrValue("BEFORE_ATTRIBUTE_NAME_STATE");
            else if (A === T1.SOLIDUS) this._leaveAttrValue("SELF_CLOSING_START_TAG_STATE");
            else if (A === T1.GREATER_THAN_SIGN) this._leaveAttrValue("DATA_STATE"), this._emitCurrentToken();
            else if (A === T1.EOF) this._err(OQ.eofInTag), this._emitEOFToken();
            else this._err(OQ.missingWhitespaceBetweenAttributes), this._reconsumeInState("BEFORE_ATTRIBUTE_NAME_STATE")
        } ["SELF_CLOSING_START_TAG_STATE"](A) {
            if (A === T1.GREATER_THAN_SIGN) this.currentToken.selfClosing = !0, this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EOF) this._err(OQ.eofInTag), this._emitEOFToken();
            else this._err(OQ.unexpectedSolidusInTag), this._reconsumeInState("BEFORE_ATTRIBUTE_NAME_STATE")
        } ["BOGUS_COMMENT_STATE"](A) {
            if (A === T1.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EOF) this._emitCurrentToken(), this._emitEOFToken();
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentToken.data += wZ.REPLACEMENT_CHARACTER;
            else this.currentToken.data += NI(A)
        } ["MARKUP_DECLARATION_OPEN_STATE"](A) {
            if (this._consumeSequenceIfMatch(O2A.DASH_DASH_STRING, A, !0)) this._createCommentToken(), this.state = "COMMENT_START_STATE";
            else if (this._consumeSequenceIfMatch(O2A.DOCTYPE_STRING, A, !1)) this.state = "DOCTYPE_STATE";
            else if (this._consumeSequenceIfMatch(O2A.CDATA_START_STRING, A, !0))
                if (this.allowCDATA) this.state = "CDATA_SECTION_STATE";
                else this._err(OQ.cdataInHtmlContent), this._createCommentToken(), this.currentToken.data = "[CDATA[", this.state = "BOGUS_COMMENT_STATE";
            else if (!this._ensureHibernation()) this._err(OQ.incorrectlyOpenedComment), this._createCommentToken(), this._reconsumeInState("BOGUS_COMMENT_STATE")
        } ["COMMENT_START_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "COMMENT_START_DASH_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.abruptClosingOfEmptyComment), this.state = "DATA_STATE", this._emitCurrentToken();
            else this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_START_DASH_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "COMMENT_END_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.abruptClosingOfEmptyComment), this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EOF) this._err(OQ.eofInComment), this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.data += "-", this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "COMMENT_END_DASH_STATE";
            else if (A === T1.LESS_THAN_SIGN) this.currentToken.data += "<", this.state = "COMMENT_LESS_THAN_SIGN_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentToken.data += wZ.REPLACEMENT_CHARACTER;
            else if (A === T1.EOF) this._err(OQ.eofInComment), this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.data += NI(A)
        } ["COMMENT_LESS_THAN_SIGN_STATE"](A) {
            if (A === T1.EXCLAMATION_MARK) this.currentToken.data += "!", this.state = "COMMENT_LESS_THAN_SIGN_BANG_STATE";
            else if (A === T1.LESS_THAN_SIGN) this.currentToken.data += "!";
            else this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_LESS_THAN_SIGN_BANG_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "COMMENT_LESS_THAN_SIGN_BANG_DASH_STATE";
            else this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_LESS_THAN_SIGN_BANG_DASH_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH_STATE";
            else this._reconsumeInState("COMMENT_END_DASH_STATE")
        } ["COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH_STATE"](A) {
            if (A !== T1.GREATER_THAN_SIGN && A !== T1.EOF) this._err(OQ.nestedComment);
            this._reconsumeInState("COMMENT_END_STATE")
        } ["COMMENT_END_DASH_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.state = "COMMENT_END_STATE";
            else if (A === T1.EOF) this._err(OQ.eofInComment), this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.data += "-", this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_END_STATE"](A) {
            if (A === T1.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EXCLAMATION_MARK) this.state = "COMMENT_END_BANG_STATE";
            else if (A === T1.HYPHEN_MINUS) this.currentToken.data += "-";
            else if (A === T1.EOF) this._err(OQ.eofInComment), this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.data += "--", this._reconsumeInState("COMMENT_STATE")
        } ["COMMENT_END_BANG_STATE"](A) {
            if (A === T1.HYPHEN_MINUS) this.currentToken.data += "--!", this.state = "COMMENT_END_DASH_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.incorrectlyClosedComment), this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EOF) this._err(OQ.eofInComment), this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.data += "--!", this._reconsumeInState("COMMENT_STATE")
        } ["DOCTYPE_STATE"](A) {
            if (IJ(A)) this.state = "BEFORE_DOCTYPE_NAME_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._reconsumeInState("BEFORE_DOCTYPE_NAME_STATE");
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this._createDoctypeToken(null), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(OQ.missingWhitespaceBeforeDoctypeName), this._reconsumeInState("BEFORE_DOCTYPE_NAME_STATE")
        } ["BEFORE_DOCTYPE_NAME_STATE"](A) {
            if (IJ(A)) return;
            if (TP(A)) this._createDoctypeToken($o(A)), this.state = "DOCTYPE_NAME_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this._createDoctypeToken(wZ.REPLACEMENT_CHARACTER), this.state = "DOCTYPE_NAME_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.missingDoctypeName), this._createDoctypeToken(null), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this._createDoctypeToken(null), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._createDoctypeToken(NI(A)), this.state = "DOCTYPE_NAME_STATE"
        } ["DOCTYPE_NAME_STATE"](A) {
            if (IJ(A)) this.state = "AFTER_DOCTYPE_NAME_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (TP(A)) this.currentToken.name += $o(A);
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentToken.name += wZ.REPLACEMENT_CHARACTER;
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.name += NI(A)
        } ["AFTER_DOCTYPE_NAME_STATE"](A) {
            if (IJ(A)) return;
            if (A === T1.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else if (this._consumeSequenceIfMatch(O2A.PUBLIC_STRING, A, !1)) this.state = "AFTER_DOCTYPE_PUBLIC_KEYWORD_STATE";
            else if (this._consumeSequenceIfMatch(O2A.SYSTEM_STRING, A, !1)) this.state = "AFTER_DOCTYPE_SYSTEM_KEYWORD_STATE";
            else if (!this._ensureHibernation()) this._err(OQ.invalidCharacterSequenceAfterDoctypeName), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["AFTER_DOCTYPE_PUBLIC_KEYWORD_STATE"](A) {
            if (IJ(A)) this.state = "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER_STATE";
            else if (A === T1.QUOTATION_MARK) this._err(OQ.missingWhitespaceAfterDoctypePublicKeyword), this.currentToken.publicId = "", this.state = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === T1.APOSTROPHE) this._err(OQ.missingWhitespaceAfterDoctypePublicKeyword), this.currentToken.publicId = "", this.state = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.missingDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(OQ.missingQuoteBeforeDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["BEFORE_DOCTYPE_PUBLIC_IDENTIFIER_STATE"](A) {
            if (IJ(A)) return;
            if (A === T1.QUOTATION_MARK) this.currentToken.publicId = "", this.state = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === T1.APOSTROPHE) this.currentToken.publicId = "", this.state = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.missingDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(OQ.missingQuoteBeforeDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED_STATE"](A) {
            if (A === T1.QUOTATION_MARK) this.state = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentToken.publicId += wZ.REPLACEMENT_CHARACTER;
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.abruptDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.publicId += NI(A)
        } ["DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED_STATE"](A) {
            if (A === T1.APOSTROPHE) this.state = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentToken.publicId += wZ.REPLACEMENT_CHARACTER;
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.abruptDoctypePublicIdentifier), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.publicId += NI(A)
        } ["AFTER_DOCTYPE_PUBLIC_IDENTIFIER_STATE"](A) {
            if (IJ(A)) this.state = "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.QUOTATION_MARK) this._err(OQ.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === T1.APOSTROPHE) this._err(OQ.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(OQ.missingQuoteBeforeDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS_STATE"](A) {
            if (IJ(A)) return;
            if (A === T1.GREATER_THAN_SIGN) this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === T1.QUOTATION_MARK) this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === T1.APOSTROPHE) this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(OQ.missingQuoteBeforeDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["AFTER_DOCTYPE_SYSTEM_KEYWORD_STATE"](A) {
            if (IJ(A)) this.state = "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER_STATE";
            else if (A === T1.QUOTATION_MARK) this._err(OQ.missingWhitespaceAfterDoctypeSystemKeyword), this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === T1.APOSTROPHE) this._err(OQ.missingWhitespaceAfterDoctypeSystemKeyword), this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.missingDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(OQ.missingQuoteBeforeDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["BEFORE_DOCTYPE_SYSTEM_IDENTIFIER_STATE"](A) {
            if (IJ(A)) return;
            if (A === T1.QUOTATION_MARK) this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE";
            else if (A === T1.APOSTROPHE) this.currentToken.systemId = "", this.state = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE";
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.missingDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this.state = "DATA_STATE", this._emitCurrentToken();
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(OQ.missingQuoteBeforeDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED_STATE"](A) {
            if (A === T1.QUOTATION_MARK) this.state = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentToken.systemId += wZ.REPLACEMENT_CHARACTER;
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.abruptDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.systemId += NI(A)
        } ["DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED_STATE"](A) {
            if (A === T1.APOSTROPHE) this.state = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter), this.currentToken.systemId += wZ.REPLACEMENT_CHARACTER;
            else if (A === T1.GREATER_THAN_SIGN) this._err(OQ.abruptDoctypeSystemIdentifier), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this.currentToken.systemId += NI(A)
        } ["AFTER_DOCTYPE_SYSTEM_IDENTIFIER_STATE"](A) {
            if (IJ(A)) return;
            if (A === T1.GREATER_THAN_SIGN) this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === T1.EOF) this._err(OQ.eofInDoctype), this.currentToken.forceQuirks = !0, this._emitCurrentToken(), this._emitEOFToken();
            else this._err(OQ.unexpectedCharacterAfterDoctypeSystemIdentifier), this._reconsumeInState("BOGUS_DOCTYPE_STATE")
        } ["BOGUS_DOCTYPE_STATE"](A) {
            if (A === T1.GREATER_THAN_SIGN) this._emitCurrentToken(), this.state = "DATA_STATE";
            else if (A === T1.NULL) this._err(OQ.unexpectedNullCharacter);
            else if (A === T1.EOF) this._emitCurrentToken(), this._emitEOFToken()
        } ["CDATA_SECTION_STATE"](A) {
            if (A === T1.RIGHT_SQUARE_BRACKET) this.state = "CDATA_SECTION_BRACKET_STATE";
            else if (A === T1.EOF) this._err(OQ.eofInCdata), this._emitEOFToken();
            else this._emitCodePoint(A)
        } ["CDATA_SECTION_BRACKET_STATE"](A) {
            if (A === T1.RIGHT_SQUARE_BRACKET) this.state = "CDATA_SECTION_END_STATE";
            else this._emitChars("]"), this._reconsumeInState("CDATA_SECTION_STATE")
        } ["CDATA_SECTION_END_STATE"](A) {
            if (A === T1.GREATER_THAN_SIGN) this.state = "DATA_STATE";
            else if (A === T1.RIGHT_SQUARE_BRACKET) this._emitChars("]");
            else this._emitChars("]]"), this._reconsumeInState("CDATA_SECTION_STATE")
        } ["CHARACTER_REFERENCE_STATE"](A) {
            if (this.tempBuff = [T1.AMPERSAND], A === T1.NUMBER_SIGN) this.tempBuff.push(A), this.state = "NUMERIC_CHARACTER_REFERENCE_STATE";
            else if (AY0(A)) this._reconsumeInState("NAMED_CHARACTER_REFERENCE_STATE");
            else this._flushCodePointsConsumedAsCharacterReference(), this._reconsumeInState(this.returnState)
        } ["NAMED_CHARACTER_REFERENCE_STATE"](A) {
            let Q = this._matchNamedCharacterReference(A);
            if (this._ensureHibernation()) this.tempBuff = [T1.AMPERSAND];
            else if (Q) {
                let B = this.tempBuff[this.tempBuff.length - 1] === T1.SEMICOLON;
                if (!this._isCharacterReferenceAttributeQuirk(B)) {
                    if (!B) this._errOnNextCodePoint(OQ.missingSemicolonAfterCharacterReference);
                    this.tempBuff = Q
                }
                this._flushCodePointsConsumedAsCharacterReference(), this.state = this.returnState
            } else this._flushCodePointsConsumedAsCharacterReference(), this.state = "AMBIGUOS_AMPERSAND_STATE"
        } ["AMBIGUOS_AMPERSAND_STATE"](A) {
            if (AY0(A))
                if (this._isCharacterReferenceInAttribute()) this.currentAttr.value += NI(A);
                else this._emitCodePoint(A);
            else {
                if (A === T1.SEMICOLON) this._err(OQ.unknownNamedCharacterReference);
                this._reconsumeInState(this.returnState)
            }
        } ["NUMERIC_CHARACTER_REFERENCE_STATE"](A) {
            if (this.charRefCode = 0, A === T1.LATIN_SMALL_X || A === T1.LATIN_CAPITAL_X) this.tempBuff.push(A), this.state = "HEXADEMICAL_CHARACTER_REFERENCE_START_STATE";
            else this._reconsumeInState("DECIMAL_CHARACTER_REFERENCE_START_STATE")
        } ["HEXADEMICAL_CHARACTER_REFERENCE_START_STATE"](A) {
            if (J75(A)) this._reconsumeInState("HEXADEMICAL_CHARACTER_REFERENCE_STATE");
            else this._err(OQ.absenceOfDigitsInNumericCharacterReference), this._flushCodePointsConsumedAsCharacterReference(), this._reconsumeInState(this.returnState)
        } ["DECIMAL_CHARACTER_REFERENCE_START_STATE"](A) {
            if (hPA(A)) this._reconsumeInState("DECIMAL_CHARACTER_REFERENCE_STATE");
            else this._err(OQ.absenceOfDigitsInNumericCharacterReference), this._flushCodePointsConsumedAsCharacterReference(), this._reconsumeInState(this.returnState)
        } ["HEXADEMICAL_CHARACTER_REFERENCE_STATE"](A) {
            if (O72(A)) this.charRefCode = this.charRefCode * 16 + A - 55;
            else if (M72(A)) this.charRefCode = this.charRefCode * 16 + A - 87;
            else if (hPA(A)) this.charRefCode = this.charRefCode * 16 + A - 48;
            else if (A === T1.SEMICOLON) this.state = "NUMERIC_CHARACTER_REFERENCE_END_STATE";
            else this._err(OQ.missingSemicolonAfterCharacterReference), this._reconsumeInState("NUMERIC_CHARACTER_REFERENCE_END_STATE")
        } ["DECIMAL_CHARACTER_REFERENCE_STATE"](A) {
            if (hPA(A)) this.charRefCode = this.charRefCode * 10 + A - 48;
            else if (A === T1.SEMICOLON) this.state = "NUMERIC_CHARACTER_REFERENCE_END_STATE";
            else this._err(OQ.missingSemicolonAfterCharacterReference), this._reconsumeInState("NUMERIC_CHARACTER_REFERENCE_END_STATE")
        } ["NUMERIC_CHARACTER_REFERENCE_END_STATE"]() {
            if (this.charRefCode === T1.NULL) this._err(OQ.nullCharacterReference), this.charRefCode = T1.REPLACEMENT_CHARACTER;
            else if (this.charRefCode > 1114111) this._err(OQ.characterReferenceOutsideUnicodeRange), this.charRefCode = T1.REPLACEMENT_CHARACTER;
            else if (wZ.isSurrogate(this.charRefCode)) this._err(OQ.surrogateCharacterReference), this.charRefCode = T1.REPLACEMENT_CHARACTER;
            else if (wZ.isUndefinedCodePoint(this.charRefCode)) this._err(OQ.noncharacterCharacterReference);
            else if (wZ.isControlCodePoint(this.charRefCode) || this.charRefCode === T1.CARRIAGE_RETURN) {
                this._err(OQ.controlCharacterReference);
                let A = Y75[this.charRefCode];
                if (A) this.charRefCode = A
            }
            this.tempBuff = [this.charRefCode], this._flushCodePointsConsumedAsCharacterReference(), this._reconsumeInState(this.returnState)
        }
    }
    xY.CHARACTER_TOKEN = "CHARACTER_TOKEN";
    xY.NULL_CHARACTER_TOKEN = "NULL_CHARACTER_TOKEN";
    xY.WHITESPACE_CHARACTER_TOKEN = "WHITESPACE_CHARACTER_TOKEN";
    xY.START_TAG_TOKEN = "START_TAG_TOKEN";
    xY.END_TAG_TOKEN = "END_TAG_TOKEN";
    xY.COMMENT_TOKEN = "COMMENT_TOKEN";
    xY.DOCTYPE_TOKEN = "DOCTYPE_TOKEN";
    xY.EOF_TOKEN = "EOF_TOKEN";
    xY.HIBERNATION_TOKEN = "HIBERNATION_TOKEN";
    xY.MODE = {
        DATA: "DATA_STATE",
        RCDATA: "RCDATA_STATE",
        RAWTEXT: "RAWTEXT_STATE",
        SCRIPT_DATA: "SCRIPT_DATA_STATE",
        PLAINTEXT: "PLAINTEXT_STATE"
    };
    xY.getTokenAttr = function(A, Q) {
        for (let B = A.attrs.length - 1; B >= 0; B--)
            if (A.attrs[B].name === Q) return A.attrs[B].value;
        return null
    };
    R72.exports = xY
});
