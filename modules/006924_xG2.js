var xG2 = U((DIZ, SG2) => {
    var h1 = gPA(),
        _G5 = S72(),
        FG2 = y72(),
        jG5 = i72(),
        TG5 = ZG2(),
        EG2 = Tk(),
        PG5 = IY0(),
        SG5 = WY0(),
        zG2 = KY0(),
        Pk = DG2(),
        bF = F71(),
        xG5 = D71(),
        j2A = wo(),
        UA = j2A.TAG_NAMES,
        l2 = j2A.NAMESPACES,
        RG2 = j2A.ATTRS,
        yG5 = {
            scriptingEnabled: !0,
            sourceCodeLocationInfo: !1,
            onParseError: null,
            treeAdapter: PG5
        },
        vG5 = {
            [UA.TR]: "IN_ROW_MODE",
            [UA.TBODY]: "IN_TABLE_BODY_MODE",
            [UA.THEAD]: "IN_TABLE_BODY_MODE",
            [UA.TFOOT]: "IN_TABLE_BODY_MODE",
            [UA.CAPTION]: "IN_CAPTION_MODE",
            [UA.COLGROUP]: "IN_COLUMN_GROUP_MODE",
            [UA.TABLE]: "IN_TABLE_MODE",
            [UA.BODY]: "IN_BODY_MODE",
            [UA.FRAMESET]: "IN_FRAMESET_MODE"
        },
        kG5 = {
            [UA.CAPTION]: "IN_TABLE_MODE",
            [UA.COLGROUP]: "IN_TABLE_MODE",
            [UA.TBODY]: "IN_TABLE_MODE",
            [UA.TFOOT]: "IN_TABLE_MODE",
            [UA.THEAD]: "IN_TABLE_MODE",
            [UA.COL]: "IN_COLUMN_GROUP_MODE",
            [UA.TR]: "IN_TABLE_BODY_MODE",
            [UA.TD]: "IN_ROW_MODE",
            [UA.TH]: "IN_ROW_MODE"
        },
        CG2 = {
            ["INITIAL_MODE"]: {
                [h1.CHARACTER_TOKEN]: mPA,
                [h1.NULL_CHARACTER_TOKEN]: mPA,
                [h1.WHITESPACE_CHARACTER_TOKEN]: z5,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: pG5,
                [h1.START_TAG_TOKEN]: mPA,
                [h1.END_TAG_TOKEN]: mPA,
                [h1.EOF_TOKEN]: mPA
            },
            ["BEFORE_HTML_MODE"]: {
                [h1.CHARACTER_TOKEN]: pPA,
                [h1.NULL_CHARACTER_TOKEN]: pPA,
                [h1.WHITESPACE_CHARACTER_TOKEN]: z5,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: cG5,
                [h1.END_TAG_TOKEN]: lG5,
                [h1.EOF_TOKEN]: pPA
            },
            ["BEFORE_HEAD_MODE"]: {
                [h1.CHARACTER_TOKEN]: cPA,
                [h1.NULL_CHARACTER_TOKEN]: cPA,
                [h1.WHITESPACE_CHARACTER_TOKEN]: z5,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: U71,
                [h1.START_TAG_TOKEN]: iG5,
                [h1.END_TAG_TOKEN]: nG5,
                [h1.EOF_TOKEN]: cPA
            },
            ["IN_HEAD_MODE"]: {
                [h1.CHARACTER_TOKEN]: lPA,
                [h1.NULL_CHARACTER_TOKEN]: lPA,
                [h1.WHITESPACE_CHARACTER_TOKEN]: fw,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: U71,
                [h1.START_TAG_TOKEN]: GD,
                [h1.END_TAG_TOKEN]: T2A,
                [h1.EOF_TOKEN]: lPA
            },
            ["IN_HEAD_NO_SCRIPT_MODE"]: {
                [h1.CHARACTER_TOKEN]: iPA,
                [h1.NULL_CHARACTER_TOKEN]: iPA,
                [h1.WHITESPACE_CHARACTER_TOKEN]: fw,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: U71,
                [h1.START_TAG_TOKEN]: aG5,
                [h1.END_TAG_TOKEN]: oG5,
                [h1.EOF_TOKEN]: iPA
            },
            ["AFTER_HEAD_MODE"]: {
                [h1.CHARACTER_TOKEN]: nPA,
                [h1.NULL_CHARACTER_TOKEN]: nPA,
                [h1.WHITESPACE_CHARACTER_TOKEN]: fw,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: U71,
                [h1.START_TAG_TOKEN]: rG5,
                [h1.END_TAG_TOKEN]: sG5,
                [h1.EOF_TOKEN]: nPA
            },
            ["IN_BODY_MODE"]: {
                [h1.CHARACTER_TOKEN]: w71,
                [h1.NULL_CHARACTER_TOKEN]: z5,
                [h1.WHITESPACE_CHARACTER_TOKEN]: _2A,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: hw,
                [h1.END_TAG_TOKEN]: DY0,
                [h1.EOF_TOKEN]: Tm
            },
            ["TEXT_MODE"]: {
                [h1.CHARACTER_TOKEN]: fw,
                [h1.NULL_CHARACTER_TOKEN]: fw,
                [h1.WHITESPACE_CHARACTER_TOKEN]: fw,
                [h1.COMMENT_TOKEN]: z5,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: z5,
                [h1.END_TAG_TOKEN]: jZ5,
                [h1.EOF_TOKEN]: TZ5
            },
            ["IN_TABLE_MODE"]: {
                [h1.CHARACTER_TOKEN]: Pm,
                [h1.NULL_CHARACTER_TOKEN]: Pm,
                [h1.WHITESPACE_CHARACTER_TOKEN]: Pm,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: FY0,
                [h1.END_TAG_TOKEN]: EY0,
                [h1.EOF_TOKEN]: Tm
            },
            ["IN_TABLE_TEXT_MODE"]: {
                [h1.CHARACTER_TOKEN]: gZ5,
                [h1.NULL_CHARACTER_TOKEN]: z5,
                [h1.WHITESPACE_CHARACTER_TOKEN]: hZ5,
                [h1.COMMENT_TOKEN]: dPA,
                [h1.DOCTYPE_TOKEN]: dPA,
                [h1.START_TAG_TOKEN]: dPA,
                [h1.END_TAG_TOKEN]: dPA,
                [h1.EOF_TOKEN]: dPA
            },
            ["IN_CAPTION_MODE"]: {
                [h1.CHARACTER_TOKEN]: w71,
                [h1.NULL_CHARACTER_TOKEN]: z5,
                [h1.WHITESPACE_CHARACTER_TOKEN]: _2A,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: uZ5,
                [h1.END_TAG_TOKEN]: mZ5,
                [h1.EOF_TOKEN]: Tm
            },
            ["IN_COLUMN_GROUP_MODE"]: {
                [h1.CHARACTER_TOKEN]: N71,
                [h1.NULL_CHARACTER_TOKEN]: N71,
                [h1.WHITESPACE_CHARACTER_TOKEN]: fw,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: dZ5,
                [h1.END_TAG_TOKEN]: pZ5,
                [h1.EOF_TOKEN]: Tm
            },
            ["IN_TABLE_BODY_MODE"]: {
                [h1.CHARACTER_TOKEN]: Pm,
                [h1.NULL_CHARACTER_TOKEN]: Pm,
                [h1.WHITESPACE_CHARACTER_TOKEN]: Pm,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: cZ5,
                [h1.END_TAG_TOKEN]: lZ5,
                [h1.EOF_TOKEN]: Tm
            },
            ["IN_ROW_MODE"]: {
                [h1.CHARACTER_TOKEN]: Pm,
                [h1.NULL_CHARACTER_TOKEN]: Pm,
                [h1.WHITESPACE_CHARACTER_TOKEN]: Pm,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: iZ5,
                [h1.END_TAG_TOKEN]: nZ5,
                [h1.EOF_TOKEN]: Tm
            },
            ["IN_CELL_MODE"]: {
                [h1.CHARACTER_TOKEN]: w71,
                [h1.NULL_CHARACTER_TOKEN]: z5,
                [h1.WHITESPACE_CHARACTER_TOKEN]: _2A,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: aZ5,
                [h1.END_TAG_TOKEN]: oZ5,
                [h1.EOF_TOKEN]: Tm
            },
            ["IN_SELECT_MODE"]: {
                [h1.CHARACTER_TOKEN]: fw,
                [h1.NULL_CHARACTER_TOKEN]: z5,
                [h1.WHITESPACE_CHARACTER_TOKEN]: fw,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: jG2,
                [h1.END_TAG_TOKEN]: TG2,
                [h1.EOF_TOKEN]: Tm
            },
            ["IN_SELECT_IN_TABLE_MODE"]: {
                [h1.CHARACTER_TOKEN]: fw,
                [h1.NULL_CHARACTER_TOKEN]: z5,
                [h1.WHITESPACE_CHARACTER_TOKEN]: fw,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: rZ5,
                [h1.END_TAG_TOKEN]: sZ5,
                [h1.EOF_TOKEN]: Tm
            },
            ["IN_TEMPLATE_MODE"]: {
                [h1.CHARACTER_TOKEN]: w71,
                [h1.NULL_CHARACTER_TOKEN]: z5,
                [h1.WHITESPACE_CHARACTER_TOKEN]: _2A,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: tZ5,
                [h1.END_TAG_TOKEN]: eZ5,
                [h1.EOF_TOKEN]: PG2
            },
            ["AFTER_BODY_MODE"]: {
                [h1.CHARACTER_TOKEN]: L71,
                [h1.NULL_CHARACTER_TOKEN]: L71,
                [h1.WHITESPACE_CHARACTER_TOKEN]: _2A,
                [h1.COMMENT_TOKEN]: dG5,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: AY5,
                [h1.END_TAG_TOKEN]: QY5,
                [h1.EOF_TOKEN]: uPA
            },
            ["IN_FRAMESET_MODE"]: {
                [h1.CHARACTER_TOKEN]: z5,
                [h1.NULL_CHARACTER_TOKEN]: z5,
                [h1.WHITESPACE_CHARACTER_TOKEN]: fw,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: BY5,
                [h1.END_TAG_TOKEN]: GY5,
                [h1.EOF_TOKEN]: uPA
            },
            ["AFTER_FRAMESET_MODE"]: {
                [h1.CHARACTER_TOKEN]: z5,
                [h1.NULL_CHARACTER_TOKEN]: z5,
                [h1.WHITESPACE_CHARACTER_TOKEN]: fw,
                [h1.COMMENT_TOKEN]: TV,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: ZY5,
                [h1.END_TAG_TOKEN]: YY5,
                [h1.EOF_TOKEN]: uPA
            },
            ["AFTER_AFTER_BODY_MODE"]: {
                [h1.CHARACTER_TOKEN]: q71,
                [h1.NULL_CHARACTER_TOKEN]: q71,
                [h1.WHITESPACE_CHARACTER_TOKEN]: _2A,
                [h1.COMMENT_TOKEN]: $G2,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: JY5,
                [h1.END_TAG_TOKEN]: q71,
                [h1.EOF_TOKEN]: uPA
            },
            ["AFTER_AFTER_FRAMESET_MODE"]: {
                [h1.CHARACTER_TOKEN]: z5,
                [h1.NULL_CHARACTER_TOKEN]: z5,
                [h1.WHITESPACE_CHARACTER_TOKEN]: _2A,
                [h1.COMMENT_TOKEN]: $G2,
                [h1.DOCTYPE_TOKEN]: z5,
                [h1.START_TAG_TOKEN]: XY5,
                [h1.END_TAG_TOKEN]: z5,
                [h1.EOF_TOKEN]: uPA
            }
        };
    class _G2 {
        constructor(A) {
            if (this.options = SG5(yG5, A), this.treeAdapter = this.options.treeAdapter, this.pendingScript = null, this.options.sourceCodeLocationInfo) EG2.install(this, jG5);
            if (this.options.onParseError) EG2.install(this, TG5, {
                onParseError: this.options.onParseError
            })
        }
        parse(A) {
            let Q = this.treeAdapter.createDocument();
            return this._bootstrap(Q, null), this.tokenizer.write(A, !0), this._runParsingLoop(null), Q
        }
        parseFragment(A, Q) {
            if (!Q) Q = this.treeAdapter.createElement(UA.TEMPLATE, l2.HTML, []);
            let B = this.treeAdapter.createElement("documentmock", l2.HTML, []);
            if (this._bootstrap(B, Q), this.treeAdapter.getTagName(Q) === UA.TEMPLATE) this._pushTmplInsertionMode("IN_TEMPLATE_MODE");
            this._initTokenizerForFragmentParsing(), this._insertFakeRootElement(), this._resetInsertionMode(), this._findFormInFragmentContext(), this.tokenizer.write(A, !0), this._runParsingLoop(null);
            let G = this.treeAdapter.getFirstChild(B),
                Z = this.treeAdapter.createDocumentFragment();
            return this._adoptNodes(G, Z), Z
        }
        _bootstrap(A, Q) {
            this.tokenizer = new h1(this.options), this.stopped = !1, this.insertionMode = "INITIAL_MODE", this.originalInsertionMode = "", this.document = A, this.fragmentContext = Q, this.headElement = null, this.formElement = null, this.openElements = new _G5(this.document, this.treeAdapter), this.activeFormattingElements = new FG2(this.treeAdapter), this.tmplInsertionModeStack = [], this.tmplInsertionModeStackTop = -1, this.currentTmplInsertionMode = null, this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = !1, this.framesetOk = !0, this.skipNextNewLine = !1, this.fosterParentingEnabled = !1
        }
        _err() {}
        _runParsingLoop(A) {
            while (!this.stopped) {
                this._setupTokenizerCDATAMode();
                let Q = this.tokenizer.getNextToken();
                if (Q.type === h1.HIBERNATION_TOKEN) break;
                if (this.skipNextNewLine) {
                    if (this.skipNextNewLine = !1, Q.type === h1.WHITESPACE_CHARACTER_TOKEN && Q.chars[0] === `
`) {
                        if (Q.chars.length === 1) continue;
                        Q.chars = Q.chars.substr(1)
                    }
                }
                if (this._processInputToken(Q), A && this.pendingScript) break
            }
        }
        runParsingLoopForCurrentChunk(A, Q) {
            if (this._runParsingLoop(Q), Q && this.pendingScript) {
                let B = this.pendingScript;
                this.pendingScript = null, Q(B);
                return
            }
            if (A) A()
        }
        _setupTokenizerCDATAMode() {
            let A = this._getAdjustedCurrentElement();
            this.tokenizer.allowCDATA = A && A !== this.document && this.treeAdapter.getNamespaceURI(A) !== l2.HTML && !this._isIntegrationPoint(A)
        }
        _switchToTextParsing(A, Q) {
            this._insertElement(A, l2.HTML), this.tokenizer.state = Q, this.originalInsertionMode = this.insertionMode, this.insertionMode = "TEXT_MODE"
        }
        switchToPlaintextParsing() {
            this.insertionMode = "TEXT_MODE", this.originalInsertionMode = "IN_BODY_MODE", this.tokenizer.state = h1.MODE.PLAINTEXT
        }
        _getAdjustedCurrentElement() {
            return this.openElements.stackTop === 0 && this.fragmentContext ? this.fragmentContext : this.openElements.current
        }
        _findFormInFragmentContext() {
            let A = this.fragmentContext;
            do {
                if (this.treeAdapter.getTagName(A) === UA.FORM) {
                    this.formElement = A;
                    break
                }
                A = this.treeAdapter.getParentNode(A)
            } while (A)
        }
        _initTokenizerForFragmentParsing() {
            if (this.treeAdapter.getNamespaceURI(this.fragmentContext) === l2.HTML) {
                let A = this.treeAdapter.getTagName(this.fragmentContext);
                if (A === UA.TITLE || A === UA.TEXTAREA) this.tokenizer.state = h1.MODE.RCDATA;
                else if (A === UA.STYLE || A === UA.XMP || A === UA.IFRAME || A === UA.NOEMBED || A === UA.NOFRAMES || A === UA.NOSCRIPT) this.tokenizer.state = h1.MODE.RAWTEXT;
                else if (A === UA.SCRIPT) this.tokenizer.state = h1.MODE.SCRIPT_DATA;
                else if (A === UA.PLAINTEXT) this.tokenizer.state = h1.MODE.PLAINTEXT
            }
        }
        _setDocumentType(A) {
            let Q = A.name || "",
                B = A.publicId || "",
                G = A.systemId || "";
            this.treeAdapter.setDocumentType(this.document, Q, B, G)
        }
        _attachElementToTree(A) {
            if (this._shouldFosterParentOnInsertion()) this._fosterParentElement(A);
            else {
                let Q = this.openElements.currentTmplContent || this.openElements.current;
                this.treeAdapter.appendChild(Q, A)
            }
        }
        _appendElement(A, Q) {
            let B = this.treeAdapter.createElement(A.tagName, Q, A.attrs);
            this._attachElementToTree(B)
        }
        _insertElement(A, Q) {
            let B = this.treeAdapter.createElement(A.tagName, Q, A.attrs);
            this._attachElementToTree(B), this.openElements.push(B)
        }
        _insertFakeElement(A) {
            let Q = this.treeAdapter.createElement(A, l2.HTML, []);
            this._attachElementToTree(Q), this.openElements.push(Q)
        }
        _insertTemplate(A) {
            let Q = this.treeAdapter.createElement(A.tagName, l2.HTML, A.attrs),
                B = this.treeAdapter.createDocumentFragment();
            this.treeAdapter.setTemplateContent(Q, B), this._attachElementToTree(Q), this.openElements.push(Q)
        }
        _insertFakeRootElement() {
            let A = this.treeAdapter.createElement(UA.HTML, l2.HTML, []);
            this.treeAdapter.appendChild(this.openElements.current, A), this.openElements.push(A)
        }
        _appendCommentNode(A, Q) {
            let B = this.treeAdapter.createCommentNode(A.data);
            this.treeAdapter.appendChild(Q, B)
        }
        _insertCharacters(A) {
            if (this._shouldFosterParentOnInsertion()) this._fosterParentText(A.chars);
            else {
                let Q = this.openElements.currentTmplContent || this.openElements.current;
                this.treeAdapter.insertText(Q, A.chars)
            }
        }
        _adoptNodes(A, Q) {
            for (let B = this.treeAdapter.getFirstChild(A); B; B = this.treeAdapter.getFirstChild(A)) this.treeAdapter.detachNode(B), this.treeAdapter.appendChild(Q, B)
        }
        _shouldProcessTokenInForeignContent(A) {
            let Q = this._getAdjustedCurrentElement();
            if (!Q || Q === this.document) return !1;
            let B = this.treeAdapter.getNamespaceURI(Q);
            if (B === l2.HTML) return !1;
            if (this.treeAdapter.getTagName(Q) === UA.ANNOTATION_XML && B === l2.MATHML && A.type === h1.START_TAG_TOKEN && A.tagName === UA.SVG) return !1;
            let G = A.type === h1.CHARACTER_TOKEN || A.type === h1.NULL_CHARACTER_TOKEN || A.type === h1.WHITESPACE_CHARACTER_TOKEN;
            if ((A.type === h1.START_TAG_TOKEN && A.tagName !== UA.MGLYPH && A.tagName !== UA.MALIGNMARK || G) && this._isIntegrationPoint(Q, l2.MATHML)) return !1;
            if ((A.type === h1.START_TAG_TOKEN || G) && this._isIntegrationPoint(Q, l2.HTML)) return !1;
            return A.type !== h1.EOF_TOKEN
        }
        _processToken(A) {
            CG2[this.insertionMode][A.type](this, A)
        }
        _processTokenInBodyMode(A) {
            CG2.IN_BODY_MODE[A.type](this, A)
        }
        _processTokenInForeignContent(A) {
            if (A.type === h1.CHARACTER_TOKEN) WY5(this, A);
            else if (A.type === h1.NULL_CHARACTER_TOKEN) IY5(this, A);
            else if (A.type === h1.WHITESPACE_CHARACTER_TOKEN) fw(this, A);
            else if (A.type === h1.COMMENT_TOKEN) TV(this, A);
            else if (A.type === h1.START_TAG_TOKEN) KY5(this, A);
            else if (A.type === h1.END_TAG_TOKEN) VY5(this, A)
        }
        _processInputToken(A) {
            if (this._shouldProcessTokenInForeignContent(A)) this._processTokenInForeignContent(A);
            else this._processToken(A);
            if (A.type === h1.START_TAG_TOKEN && A.selfClosing && !A.ackSelfClosing) this._err(bF.nonVoidHtmlElementStartTagWithTrailingSolidus)
        }
        _isIntegrationPoint(A, Q) {
            let B = this.treeAdapter.getTagName(A),
                G = this.treeAdapter.getNamespaceURI(A),
                Z = this.treeAdapter.getAttrList(A);
            return Pk.isIntegrationPoint(B, G, Z, Q)
        }
        _reconstructActiveFormattingElements() {
            let A = this.activeFormattingElements.length;
            if (A) {
                let Q = A,
                    B = null;
                do
                    if (Q--, B = this.activeFormattingElements.entries[Q], B.type === FG2.MARKER_ENTRY || this.openElements.contains(B.element)) {
                        Q++;
                        break
                    } while (Q > 0);
                for (let G = Q; G < A; G++) B = this.activeFormattingElements.entries[G], this._insertElement(B.token, this.treeAdapter.getNamespaceURI(B.element)), B.element = this.openElements.current
            }
        }
        _closeTableCell() {
            this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = "IN_ROW_MODE"
        }
        _closePElement() {
            this.openElements.generateImpliedEndTagsWithExclusion(UA.P), this.openElements.popUntilTagNamePopped(UA.P)
        }
        _resetInsertionMode() {
            for (let A = this.openElements.stackTop, Q = !1; A >= 0; A--) {
                let B = this.openElements.items[A];
                if (A === 0) {
                    if (Q = !0, this.fragmentContext) B = this.fragmentContext
                }
                let G = this.treeAdapter.getTagName(B),
                    Z = vG5[G];
                if (Z) {
                    this.insertionMode = Z;
                    break
                } else if (!Q && (G === UA.TD || G === UA.TH)) {
                    this.insertionMode = "IN_CELL_MODE";
                    break
                } else if (!Q && G === UA.HEAD) {
                    this.insertionMode = "IN_HEAD_MODE";
                    break
                } else if (G === UA.SELECT) {
                    this._resetInsertionModeForSelect(A);
                    break
                } else if (G === UA.TEMPLATE) {
                    this.insertionMode = this.currentTmplInsertionMode;
                    break
                } else if (G === UA.HTML) {
                    this.insertionMode = this.headElement ? "AFTER_HEAD_MODE" : "BEFORE_HEAD_MODE";
                    break
                } else if (Q) {
                    this.insertionMode = "IN_BODY_MODE";
                    break
                }
            }
        }
        _resetInsertionModeForSelect(A) {
            if (A > 0)
                for (let Q = A - 1; Q > 0; Q--) {
                    let B = this.openElements.items[Q],
                        G = this.treeAdapter.getTagName(B);
                    if (G === UA.TEMPLATE) break;
                    else if (G === UA.TABLE) {
                        this.insertionMode = "IN_SELECT_IN_TABLE_MODE";
                        return
                    }
                }
            this.insertionMode = "IN_SELECT_MODE"
        }
        _pushTmplInsertionMode(A) {
            this.tmplInsertionModeStack.push(A), this.tmplInsertionModeStackTop++, this.currentTmplInsertionMode = A
        }
        _popTmplInsertionMode() {
            this.tmplInsertionModeStack.pop(), this.tmplInsertionModeStackTop--, this.currentTmplInsertionMode = this.tmplInsertionModeStack[this.tmplInsertionModeStackTop]
        }
        _isElementCausesFosterParenting(A) {
            let Q = this.treeAdapter.getTagName(A);
            return Q === UA.TABLE || Q === UA.TBODY || Q === UA.TFOOT || Q === UA.THEAD || Q === UA.TR
        }
        _shouldFosterParentOnInsertion() {
            return this.fosterParentingEnabled && this._isElementCausesFosterParenting(this.openElements.current)
        }
        _findFosterParentingLocation() {
            let A = {
                parent: null,
                beforeElement: null
            };
            for (let Q = this.openElements.stackTop; Q >= 0; Q--) {
                let B = this.openElements.items[Q],
                    G = this.treeAdapter.getTagName(B),
                    Z = this.treeAdapter.getNamespaceURI(B);
                if (G === UA.TEMPLATE && Z === l2.HTML) {
                    A.parent = this.treeAdapter.getTemplateContent(B);
                    break
                } else if (G === UA.TABLE) {
                    if (A.parent = this.treeAdapter.getParentNode(B), A.parent) A.beforeElement = B;
                    else A.parent = this.openElements.items[Q - 1];
                    break
                }
            }
            if (!A.parent) A.parent = this.openElements.items[0];
            return A
        }
        _fosterParentElement(A) {
            let Q = this._findFosterParentingLocation();
            if (Q.beforeElement) this.treeAdapter.insertBefore(Q.parent, A, Q.beforeElement);
            else this.treeAdapter.appendChild(Q.parent, A)
        }
        _fosterParentText(A) {
            let Q = this._findFosterParentingLocation();
            if (Q.beforeElement) this.treeAdapter.insertTextBefore(Q.parent, A, Q.beforeElement);
            else this.treeAdapter.insertText(Q.parent, A)
        }
        _isSpecialElement(A) {
            let Q = this.treeAdapter.getTagName(A),
                B = this.treeAdapter.getNamespaceURI(A);
            return j2A.SPECIAL_ELEMENTS[B][Q]
        }
    }
    SG2.exports = _G2;

    function bG5(A, Q) {
        let B = A.activeFormattingElements.getElementEntryInScopeWithTagName(Q.tagName);
        if (B) {
            if (!A.openElements.contains(B.element)) A.activeFormattingElements.removeEntry(B), B = null;
            else if (!A.openElements.hasInScope(Q.tagName)) B = null
        } else SP(A, Q);
        return B
    }

    function fG5(A, Q) {
        let B = null;
        for (let G = A.openElements.stackTop; G >= 0; G--) {
            let Z = A.openElements.items[G];
            if (Z === Q.element) break;
            if (A._isSpecialElement(Z)) B = Z
        }
        if (!B) A.openElements.popUntilElementPopped(Q.element), A.activeFormattingElements.removeEntry(Q);
        return B
    }

    function hG5(A, Q, B) {
        let G = Q,
            Z = A.openElements.getCommonAncestor(Q);
        for (let Y = 0, J = Z; J !== B; Y++, J = Z) {
            Z = A.openElements.getCommonAncestor(J);
            let X = A.activeFormattingElements.getElementEntry(J),
                I = X && Y >= 3;
            if (!X || I) {
                if (I) A.activeFormattingElements.removeEntry(X);
                A.openElements.remove(J)
            } else {
                if (J = gG5(A, X), G === Q) A.activeFormattingElements.bookmark = X;
                A.treeAdapter.detachNode(G), A.treeAdapter.appendChild(J, G), G = J
            }
        }
        return G
    }

    function gG5(A, Q) {
        let B = A.treeAdapter.getNamespaceURI(Q.element),
            G = A.treeAdapter.createElement(Q.token.tagName, B, Q.token.attrs);
        return A.openElements.replace(Q.element, G), Q.element = G, G
    }

    function uG5(A, Q, B) {
        if (A._isElementCausesFosterParenting(Q)) A._fosterParentElement(B);
        else {
            let G = A.treeAdapter.getTagName(Q),
                Z = A.treeAdapter.getNamespaceURI(Q);
            if (G === UA.TEMPLATE && Z === l2.HTML) Q = A.treeAdapter.getTemplateContent(Q);
            A.treeAdapter.appendChild(Q, B)
        }
    }

    function mG5(A, Q, B) {
        let G = A.treeAdapter.getNamespaceURI(B.element),
            Z = B.token,
            Y = A.treeAdapter.createElement(Z.tagName, G, Z.attrs);
        A._adoptNodes(Q, Y), A.treeAdapter.appendChild(Q, Y), A.activeFormattingElements.insertElementAfterBookmark(Y, B.token), A.activeFormattingElements.removeEntry(B), A.openElements.remove(B.element), A.openElements.insertAfter(Q, Y)
    }

    function No(A, Q) {
        let B;
        for (let G = 0; G < 8; G++) {
            if (B = bG5(A, Q, B), !B) break;
            let Z = fG5(A, B);
            if (!Z) break;
            A.activeFormattingElements.bookmark = B;
            let Y = hG5(A, Z, B.element),
                J = A.openElements.getCommonAncestor(B.element);
            A.treeAdapter.detachNode(Y), uG5(A, J, Y), mG5(A, Z, B)
        }
    }

    function z5() {}

    function U71(A) {
        A._err(bF.misplacedDoctype)
    }

    function TV(A, Q) {
        A._appendCommentNode(Q, A.openElements.currentTmplContent || A.openElements.current)
    }

    function dG5(A, Q) {
        A._appendCommentNode(Q, A.openElements.items[0])
    }

    function $G2(A, Q) {
        A._appendCommentNode(Q, A.document)
    }

    function fw(A, Q) {
        A._insertCharacters(Q)
    }

    function uPA(A) {
        A.stopped = !0
    }

    function pG5(A, Q) {
        A._setDocumentType(Q);
        let B = Q.forceQuirks ? j2A.DOCUMENT_MODE.QUIRKS : zG2.getDocumentMode(Q);
        if (!zG2.isConforming(Q)) A._err(bF.nonConformingDoctype);
        A.treeAdapter.setDocumentMode(A.document, B), A.insertionMode = "BEFORE_HTML_MODE"
    }

    function mPA(A, Q) {
        A._err(bF.missingDoctype, {
            beforeToken: !0
        }), A.treeAdapter.setDocumentMode(A.document, j2A.DOCUMENT_MODE.QUIRKS), A.insertionMode = "BEFORE_HTML_MODE", A._processToken(Q)
    }

    function cG5(A, Q) {
        if (Q.tagName === UA.HTML) A._insertElement(Q, l2.HTML), A.insertionMode = "BEFORE_HEAD_MODE";
        else pPA(A, Q)
    }

    function lG5(A, Q) {
        let B = Q.tagName;
        if (B === UA.HTML || B === UA.HEAD || B === UA.BODY || B === UA.BR) pPA(A, Q)
    }

    function pPA(A, Q) {
        A._insertFakeRootElement(), A.insertionMode = "BEFORE_HEAD_MODE", A._processToken(Q)
    }

    function iG5(A, Q) {
        let B = Q.tagName;
        if (B === UA.HTML) hw(A, Q);
        else if (B === UA.HEAD) A._insertElement(Q, l2.HTML), A.headElement = A.openElements.current, A.insertionMode = "IN_HEAD_MODE";
        else cPA(A, Q)
    }

    function nG5(A, Q) {
        let B = Q.tagName;
        if (B === UA.HEAD || B === UA.BODY || B === UA.HTML || B === UA.BR) cPA(A, Q);
        else A._err(bF.endTagWithoutMatchingOpenElement)
    }

    function cPA(A, Q) {
        A._insertFakeElement(UA.HEAD), A.headElement = A.openElements.current, A.insertionMode = "IN_HEAD_MODE", A._processToken(Q)
    }

    function GD(A, Q) {
        let B = Q.tagName;
        if (B === UA.HTML) hw(A, Q);
        else if (B === UA.BASE || B === UA.BASEFONT || B === UA.BGSOUND || B === UA.LINK || B === UA.META) A._appendElement(Q, l2.HTML), Q.ackSelfClosing = !0;
        else if (B === UA.TITLE) A._switchToTextParsing(Q, h1.MODE.RCDATA);
        else if (B === UA.NOSCRIPT)
            if (A.options.scriptingEnabled) A._switchToTextParsing(Q, h1.MODE.RAWTEXT);
            else A._insertElement(Q, l2.HTML), A.insertionMode = "IN_HEAD_NO_SCRIPT_MODE";
        else if (B === UA.NOFRAMES || B === UA.STYLE) A._switchToTextParsing(Q, h1.MODE.RAWTEXT);
        else if (B === UA.SCRIPT) A._switchToTextParsing(Q, h1.MODE.SCRIPT_DATA);
        else if (B === UA.TEMPLATE) A._insertTemplate(Q, l2.HTML), A.activeFormattingElements.insertMarker(), A.framesetOk = !1, A.insertionMode = "IN_TEMPLATE_MODE", A._pushTmplInsertionMode("IN_TEMPLATE_MODE");
        else if (B === UA.HEAD) A._err(bF.misplacedStartTagForHeadElement);
        else lPA(A, Q)
    }

    function T2A(A, Q) {
        let B = Q.tagName;
        if (B === UA.HEAD) A.openElements.pop(), A.insertionMode = "AFTER_HEAD_MODE";
        else if (B === UA.BODY || B === UA.BR || B === UA.HTML) lPA(A, Q);
        else if (B === UA.TEMPLATE)
            if (A.openElements.tmplCount > 0) {
                if (A.openElements.generateImpliedEndTagsThoroughly(), A.openElements.currentTagName !== UA.TEMPLATE) A._err(bF.closingOfElementWithOpenChildElements);
                A.openElements.popUntilTagNamePopped(UA.TEMPLATE), A.activeFormattingElements.clearToLastMarker(), A._popTmplInsertionMode(), A._resetInsertionMode()
            } else A._err(bF.endTagWithoutMatchingOpenElement);
        else A._err(bF.endTagWithoutMatchingOpenElement)
    }

    function lPA(A, Q) {
        A.openElements.pop(), A.insertionMode = "AFTER_HEAD_MODE", A._processToken(Q)
    }

    function aG5(A, Q) {
        let B = Q.tagName;
        if (B === UA.HTML) hw(A, Q);
        else if (B === UA.BASEFONT || B === UA.BGSOUND || B === UA.HEAD || B === UA.LINK || B === UA.META || B === UA.NOFRAMES || B === UA.STYLE) GD(A, Q);
        else if (B === UA.NOSCRIPT) A._err(bF.nestedNoscriptInHead);
        else iPA(A, Q)
    }

    function oG5(A, Q) {
        let B = Q.tagName;
        if (B === UA.NOSCRIPT) A.openElements.pop(), A.insertionMode = "IN_HEAD_MODE";
        else if (B === UA.BR) iPA(A, Q);
        else A._err(bF.endTagWithoutMatchingOpenElement)
    }

    function iPA(A, Q) {
        let B = Q.type === h1.EOF_TOKEN ? bF.openElementsLeftAfterEof : bF.disallowedContentInNoscriptInHead;
        A._err(B), A.openElements.pop(), A.insertionMode = "IN_HEAD_MODE", A._processToken(Q)
    }

    function rG5(A, Q) {
        let B = Q.tagName;
        if (B === UA.HTML) hw(A, Q);
        else if (B === UA.BODY) A._insertElement(Q, l2.HTML), A.framesetOk = !1, A.insertionMode = "IN_BODY_MODE";
        else if (B === UA.FRAMESET) A._insertElement(Q, l2.HTML), A.insertionMode = "IN_FRAMESET_MODE";
        else if (B === UA.BASE || B === UA.BASEFONT || B === UA.BGSOUND || B === UA.LINK || B === UA.META || B === UA.NOFRAMES || B === UA.SCRIPT || B === UA.STYLE || B === UA.TEMPLATE || B === UA.TITLE) A._err(bF.abandonedHeadElementChild), A.openElements.push(A.headElement), GD(A, Q), A.openElements.remove(A.headElement);
        else if (B === UA.HEAD) A._err(bF.misplacedStartTagForHeadElement);
        else nPA(A, Q)
    }

    function sG5(A, Q) {
        let B = Q.tagName;
        if (B === UA.BODY || B === UA.HTML || B === UA.BR) nPA(A, Q);
        else if (B === UA.TEMPLATE) T2A(A, Q);
        else A._err(bF.endTagWithoutMatchingOpenElement)
    }

    function nPA(A, Q) {
        A._insertFakeElement(UA.BODY), A.insertionMode = "IN_BODY_MODE", A._processToken(Q)
    }

    function _2A(A, Q) {
        A._reconstructActiveFormattingElements(), A._insertCharacters(Q)
    }

    function w71(A, Q) {
        A._reconstructActiveFormattingElements(), A._insertCharacters(Q), A.framesetOk = !1
    }

    function tG5(A, Q) {
        if (A.openElements.tmplCount === 0) A.treeAdapter.adoptAttributes(A.openElements.items[0], Q.attrs)
    }

    function eG5(A, Q) {
        let B = A.openElements.tryPeekProperlyNestedBodyElement();
        if (B && A.openElements.tmplCount === 0) A.framesetOk = !1, A.treeAdapter.adoptAttributes(B, Q.attrs)
    }

    function AZ5(A, Q) {
        let B = A.openElements.tryPeekProperlyNestedBodyElement();
        if (A.framesetOk && B) A.treeAdapter.detachNode(B), A.openElements.popAllUpToHtmlElement(), A._insertElement(Q, l2.HTML), A.insertionMode = "IN_FRAMESET_MODE"
    }

    function jm(A, Q) {
        if (A.openElements.hasInButtonScope(UA.P)) A._closePElement();
        A._insertElement(Q, l2.HTML)
    }

    function QZ5(A, Q) {
        if (A.openElements.hasInButtonScope(UA.P)) A._closePElement();
        let B = A.openElements.currentTagName;
        if (B === UA.H1 || B === UA.H2 || B === UA.H3 || B === UA.H4 || B === UA.H5 || B === UA.H6) A.openElements.pop();
        A._insertElement(Q, l2.HTML)
    }

    function UG2(A, Q) {
        if (A.openElements.hasInButtonScope(UA.P)) A._closePElement();
        A._insertElement(Q, l2.HTML), A.skipNextNewLine = !0, A.framesetOk = !1
    }

    function BZ5(A, Q) {
        let B = A.openElements.tmplCount > 0;
        if (!A.formElement || B) {
            if (A.openElements.hasInButtonScope(UA.P)) A._closePElement();
            if (A._insertElement(Q, l2.HTML), !B) A.formElement = A.openElements.current
        }
    }

    function GZ5(A, Q) {
        A.framesetOk = !1;
        let B = Q.tagName;
        for (let G = A.openElements.stackTop; G >= 0; G--) {
            let Z = A.openElements.items[G],
                Y = A.treeAdapter.getTagName(Z),
                J = null;
            if (B === UA.LI && Y === UA.LI) J = UA.LI;
            else if ((B === UA.DD || B === UA.DT) && (Y === UA.DD || Y === UA.DT)) J = Y;
            if (J) {
                A.openElements.generateImpliedEndTagsWithExclusion(J), A.openElements.popUntilTagNamePopped(J);
                break
            }
            if (Y !== UA.ADDRESS && Y !== UA.DIV && Y !== UA.P && A._isSpecialElement(Z)) break
        }
        if (A.openElements.hasInButtonScope(UA.P)) A._closePElement();
        A._insertElement(Q, l2.HTML)
    }

    function ZZ5(A, Q) {
        if (A.openElements.hasInButtonScope(UA.P)) A._closePElement();
        A._insertElement(Q, l2.HTML), A.tokenizer.state = h1.MODE.PLAINTEXT
    }

    function YZ5(A, Q) {
        if (A.openElements.hasInScope(UA.BUTTON)) A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(UA.BUTTON);
        A._reconstructActiveFormattingElements(), A._insertElement(Q, l2.HTML), A.framesetOk = !1
    }

    function JZ5(A, Q) {
        let B = A.activeFormattingElements.getElementEntryInScopeWithTagName(UA.A);
        if (B) No(A, Q), A.openElements.remove(B.element), A.activeFormattingElements.removeEntry(B);
        A._reconstructActiveFormattingElements(), A._insertElement(Q, l2.HTML), A.activeFormattingElements.pushElement(A.openElements.current, Q)
    }

    function LKA(A, Q) {
        A._reconstructActiveFormattingElements(), A._insertElement(Q, l2.HTML), A.activeFormattingElements.pushElement(A.openElements.current, Q)
    }

    function XZ5(A, Q) {
        if (A._reconstructActiveFormattingElements(), A.openElements.hasInScope(UA.NOBR)) No(A, Q), A._reconstructActiveFormattingElements();
        A._insertElement(Q, l2.HTML), A.activeFormattingElements.pushElement(A.openElements.current, Q)
    }

    function wG2(A, Q) {
        A._reconstructActiveFormattingElements(), A._insertElement(Q, l2.HTML), A.activeFormattingElements.insertMarker(), A.framesetOk = !1
    }

    function IZ5(A, Q) {
        if (A.treeAdapter.getDocumentMode(A.document) !== j2A.DOCUMENT_MODE.QUIRKS && A.openElements.hasInButtonScope(UA.P)) A._closePElement();
        A._insertElement(Q, l2.HTML), A.framesetOk = !1, A.insertionMode = "IN_TABLE_MODE"
    }

    function OKA(A, Q) {
        A._reconstructActiveFormattingElements(), A._appendElement(Q, l2.HTML), A.framesetOk = !1, Q.ackSelfClosing = !0
    }

    function WZ5(A, Q) {
        A._reconstructActiveFormattingElements(), A._appendElement(Q, l2.HTML);
        let B = h1.getTokenAttr(Q, RG2.TYPE);
        if (!B || B.toLowerCase() !== "hidden") A.framesetOk = !1;
        Q.ackSelfClosing = !0
    }

    function qG2(A, Q) {
        A._appendElement(Q, l2.HTML), Q.ackSelfClosing = !0
    }

    function KZ5(A, Q) {
        if (A.openElements.hasInButtonScope(UA.P)) A._closePElement();
        A._appendElement(Q, l2.HTML), A.framesetOk = !1, A.ackSelfClosing = !0
    }

    function VZ5(A, Q) {
        Q.tagName = UA.IMG, OKA(A, Q)
    }

    function HZ5(A, Q) {
        A._insertElement(Q, l2.HTML), A.skipNextNewLine = !0, A.tokenizer.state = h1.MODE.RCDATA, A.originalInsertionMode = A.insertionMode, A.framesetOk = !1, A.insertionMode = "TEXT_MODE"
    }

    function DZ5(A, Q) {
        if (A.openElements.hasInButtonScope(UA.P)) A._closePElement();
        A._reconstructActiveFormattingElements(), A.framesetOk = !1, A._switchToTextParsing(Q, h1.MODE.RAWTEXT)
    }

    function FZ5(A, Q) {
        A.framesetOk = !1, A._switchToTextParsing(Q, h1.MODE.RAWTEXT)
    }

    function NG2(A, Q) {
        A._switchToTextParsing(Q, h1.MODE.RAWTEXT)
    }

    function EZ5(A, Q) {
        if (A._reconstructActiveFormattingElements(), A._insertElement(Q, l2.HTML), A.framesetOk = !1, A.insertionMode === "IN_TABLE_MODE" || A.insertionMode === "IN_CAPTION_MODE" || A.insertionMode === "IN_TABLE_BODY_MODE" || A.insertionMode === "IN_ROW_MODE" || A.insertionMode === "IN_CELL_MODE") A.insertionMode = "IN_SELECT_IN_TABLE_MODE";
        else A.insertionMode = "IN_SELECT_MODE"
    }

    function LG2(A, Q) {
        if (A.openElements.currentTagName === UA.OPTION) A.openElements.pop();
        A._reconstructActiveFormattingElements(), A._insertElement(Q, l2.HTML)
    }

    function OG2(A, Q) {
        if (A.openElements.hasInScope(UA.RUBY)) A.openElements.generateImpliedEndTags();
        A._insertElement(Q, l2.HTML)
    }

    function zZ5(A, Q) {
        if (A.openElements.hasInScope(UA.RUBY)) A.openElements.generateImpliedEndTagsWithExclusion(UA.RTC);
        A._insertElement(Q, l2.HTML)
    }

    function CZ5(A, Q) {
        if (A.openElements.hasInButtonScope(UA.P)) A._closePElement();
        A._insertElement(Q, l2.HTML)
    }

    function $Z5(A, Q) {
        if (A._reconstructActiveFormattingElements(), Pk.adjustTokenMathMLAttrs(Q), Pk.adjustTokenXMLAttrs(Q), Q.selfClosing) A._appendElement(Q, l2.MATHML);
        else A._insertElement(Q, l2.MATHML);
        Q.ackSelfClosing = !0
    }

    function UZ5(A, Q) {
        if (A._reconstructActiveFormattingElements(), Pk.adjustTokenSVGAttrs(Q), Pk.adjustTokenXMLAttrs(Q), Q.selfClosing) A._appendElement(Q, l2.SVG);
        else A._insertElement(Q, l2.SVG);
        Q.ackSelfClosing = !0
    }

    function pR(A, Q) {
        A._reconstructActiveFormattingElements(), A._insertElement(Q, l2.HTML)
    }

    function hw(A, Q) {
        let B = Q.tagName;
        switch (B.length) {
            case 1:
                if (B === UA.I || B === UA.S || B === UA.B || B === UA.U) LKA(A, Q);
                else if (B === UA.P) jm(A, Q);
                else if (B === UA.A) JZ5(A, Q);
                else pR(A, Q);
                break;
            case 2:
                if (B === UA.DL || B === UA.OL || B === UA.UL) jm(A, Q);
                else if (B === UA.H1 || B === UA.H2 || B === UA.H3 || B === UA.H4 || B === UA.H5 || B === UA.H6) QZ5(A, Q);
                else if (B === UA.LI || B === UA.DD || B === UA.DT) GZ5(A, Q);
                else if (B === UA.EM || B === UA.TT) LKA(A, Q);
                else if (B === UA.BR) OKA(A, Q);
                else if (B === UA.HR) KZ5(A, Q);
                else if (B === UA.RB) OG2(A, Q);
                else if (B === UA.RT || B === UA.RP) zZ5(A, Q);
                else if (B !== UA.TH && B !== UA.TD && B !== UA.TR) pR(A, Q);
                break;
            case 3:
                if (B === UA.DIV || B === UA.DIR || B === UA.NAV) jm(A, Q);
                else if (B === UA.PRE) UG2(A, Q);
                else if (B === UA.BIG) LKA(A, Q);
                else if (B === UA.IMG || B === UA.WBR) OKA(A, Q);
                else if (B === UA.XMP) DZ5(A, Q);
                else if (B === UA.SVG) UZ5(A, Q);
                else if (B === UA.RTC) OG2(A, Q);
                else if (B !== UA.COL) pR(A, Q);
                break;
            case 4:
                if (B === UA.HTML) tG5(A, Q);
                else if (B === UA.BASE || B === UA.LINK || B === UA.META) GD(A, Q);
                else if (B === UA.BODY) eG5(A, Q);
                else if (B === UA.MAIN || B === UA.MENU) jm(A, Q);
                else if (B === UA.FORM) BZ5(A, Q);
                else if (B === UA.CODE || B === UA.FONT) LKA(A, Q);
                else if (B === UA.NOBR) XZ5(A, Q);
                else if (B === UA.AREA) OKA(A, Q);
                else if (B === UA.MATH) $Z5(A, Q);
                else if (B === UA.MENU) CZ5(A, Q);
                else if (B !== UA.HEAD) pR(A, Q);
                break;
            case 5:
                if (B === UA.STYLE || B === UA.TITLE) GD(A, Q);
                else if (B === UA.ASIDE) jm(A, Q);
                else if (B === UA.SMALL) LKA(A, Q);
                else if (B === UA.TABLE) IZ5(A, Q);
                else if (B === UA.EMBED) OKA(A, Q);
                else if (B === UA.INPUT) WZ5(A, Q);
                else if (B === UA.PARAM || B === UA.TRACK) qG2(A, Q);
                else if (B === UA.IMAGE) VZ5(A, Q);
                else if (B !== UA.FRAME && B !== UA.TBODY && B !== UA.TFOOT && B !== UA.THEAD) pR(A, Q);
                break;
            case 6:
                if (B === UA.SCRIPT) GD(A, Q);
                else if (B === UA.CENTER || B === UA.FIGURE || B === UA.FOOTER || B === UA.HEADER || B === UA.HGROUP || B === UA.DIALOG) jm(A, Q);
                else if (B === UA.BUTTON) YZ5(A, Q);
                else if (B === UA.STRIKE || B === UA.STRONG) LKA(A, Q);
                else if (B === UA.APPLET || B === UA.OBJECT) wG2(A, Q);
                else if (B === UA.KEYGEN) OKA(A, Q);
                else if (B === UA.SOURCE) qG2(A, Q);
                else if (B === UA.IFRAME) FZ5(A, Q);
                else if (B === UA.SELECT) EZ5(A, Q);
                else if (B === UA.OPTION) LG2(A, Q);
                else pR(A, Q);
                break;
            case 7:
                if (B === UA.BGSOUND) GD(A, Q);
                else if (B === UA.DETAILS || B === UA.ADDRESS || B === UA.ARTICLE || B === UA.SECTION || B === UA.SUMMARY) jm(A, Q);
                else if (B === UA.LISTING) UG2(A, Q);
                else if (B === UA.MARQUEE) wG2(A, Q);
                else if (B === UA.NOEMBED) NG2(A, Q);
                else if (B !== UA.CAPTION) pR(A, Q);
                break;
            case 8:
                if (B === UA.BASEFONT) GD(A, Q);
                else if (B === UA.FRAMESET) AZ5(A, Q);
                else if (B === UA.FIELDSET) jm(A, Q);
                else if (B === UA.TEXTAREA) HZ5(A, Q);
                else if (B === UA.TEMPLATE) GD(A, Q);
                else if (B === UA.NOSCRIPT)
                    if (A.options.scriptingEnabled) NG2(A, Q);
                    else pR(A, Q);
                else if (B === UA.OPTGROUP) LG2(A, Q);
                else if (B !== UA.COLGROUP) pR(A, Q);
                break;
            case 9:
                if (B === UA.PLAINTEXT) ZZ5(A, Q);
                else pR(A, Q);
                break;
            case 10:
                if (B === UA.BLOCKQUOTE || B === UA.FIGCAPTION) jm(A, Q);
                else pR(A, Q);
                break;
            default:
                pR(A, Q)
        }
    }

    function wZ5(A) {
        if (A.openElements.hasInScope(UA.BODY)) A.insertionMode = "AFTER_BODY_MODE"
    }

    function qZ5(A, Q) {
        if (A.openElements.hasInScope(UA.BODY)) A.insertionMode = "AFTER_BODY_MODE", A._processToken(Q)
    }

    function qo(A, Q) {
        let B = Q.tagName;
        if (A.openElements.hasInScope(B)) A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(B)
    }

    function NZ5(A) {
        let Q = A.openElements.tmplCount > 0,
            B = A.formElement;
        if (!Q) A.formElement = null;
        if ((B || Q) && A.openElements.hasInScope(UA.FORM))
            if (A.openElements.generateImpliedEndTags(), Q) A.openElements.popUntilTagNamePopped(UA.FORM);
            else A.openElements.remove(B)
    }

    function LZ5(A) {
        if (!A.openElements.hasInButtonScope(UA.P)) A._insertFakeElement(UA.P);
        A._closePElement()
    }

    function OZ5(A) {
        if (A.openElements.hasInListItemScope(UA.LI)) A.openElements.generateImpliedEndTagsWithExclusion(UA.LI), A.openElements.popUntilTagNamePopped(UA.LI)
    }

    function MZ5(A, Q) {
        let B = Q.tagName;
        if (A.openElements.hasInScope(B)) A.openElements.generateImpliedEndTagsWithExclusion(B), A.openElements.popUntilTagNamePopped(B)
    }

    function RZ5(A) {
        if (A.openElements.hasNumberedHeaderInScope()) A.openElements.generateImpliedEndTags(), A.openElements.popUntilNumberedHeaderPopped()
    }

    function MG2(A, Q) {
        let B = Q.tagName;
        if (A.openElements.hasInScope(B)) A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(B), A.activeFormattingElements.clearToLastMarker()
    }

    function _Z5(A) {
        A._reconstructActiveFormattingElements(), A._insertFakeElement(UA.BR), A.openElements.pop(), A.framesetOk = !1
    }

    function SP(A, Q) {
        let B = Q.tagName;
        for (let G = A.openElements.stackTop; G > 0; G--) {
            let Z = A.openElements.items[G];
            if (A.treeAdapter.getTagName(Z) === B) {
                A.openElements.generateImpliedEndTagsWithExclusion(B), A.openElements.popUntilElementPopped(Z);
                break
            }
            if (A._isSpecialElement(Z)) break
        }
    }

    function DY0(A, Q) {
        let B = Q.tagName;
        switch (B.length) {
            case 1:
                if (B === UA.A || B === UA.B || B === UA.I || B === UA.S || B === UA.U) No(A, Q);
                else if (B === UA.P) LZ5(A, Q);
                else SP(A, Q);
                break;
            case 2:
                if (B === UA.DL || B === UA.UL || B === UA.OL) qo(A, Q);
                else if (B === UA.LI) OZ5(A, Q);
                else if (B === UA.DD || B === UA.DT) MZ5(A, Q);
                else if (B === UA.H1 || B === UA.H2 || B === UA.H3 || B === UA.H4 || B === UA.H5 || B === UA.H6) RZ5(A, Q);
                else if (B === UA.BR) _Z5(A, Q);
                else if (B === UA.EM || B === UA.TT) No(A, Q);
                else SP(A, Q);
                break;
            case 3:
                if (B === UA.BIG) No(A, Q);
                else if (B === UA.DIR || B === UA.DIV || B === UA.NAV || B === UA.PRE) qo(A, Q);
                else SP(A, Q);
                break;
            case 4:
                if (B === UA.BODY) wZ5(A, Q);
                else if (B === UA.HTML) qZ5(A, Q);
                else if (B === UA.FORM) NZ5(A, Q);
                else if (B === UA.CODE || B === UA.FONT || B === UA.NOBR) No(A, Q);
                else if (B === UA.MAIN || B === UA.MENU) qo(A, Q);
                else SP(A, Q);
                break;
            case 5:
                if (B === UA.ASIDE) qo(A, Q);
                else if (B === UA.SMALL) No(A, Q);
                else SP(A, Q);
                break;
            case 6:
                if (B === UA.CENTER || B === UA.FIGURE || B === UA.FOOTER || B === UA.HEADER || B === UA.HGROUP || B === UA.DIALOG) qo(A, Q);
                else if (B === UA.APPLET || B === UA.OBJECT) MG2(A, Q);
                else if (B === UA.STRIKE || B === UA.STRONG) No(A, Q);
                else SP(A, Q);
                break;
            case 7:
                if (B === UA.ADDRESS || B === UA.ARTICLE || B === UA.DETAILS || B === UA.SECTION || B === UA.SUMMARY || B === UA.LISTING) qo(A, Q);
                else if (B === UA.MARQUEE) MG2(A, Q);
                else SP(A, Q);
                break;
            case 8:
                if (B === UA.FIELDSET) qo(A, Q);
                else if (B === UA.TEMPLATE) T2A(A, Q);
                else SP(A, Q);
                break;
            case 10:
                if (B === UA.BLOCKQUOTE || B === UA.FIGCAPTION) qo(A, Q);
                else SP(A, Q);
                break;
            default:
                SP(A, Q)
        }
    }

    function Tm(A, Q) {
        if (A.tmplInsertionModeStackTop > -1) PG2(A, Q);
        else A.stopped = !0
    }

    function jZ5(A, Q) {
        if (Q.tagName === UA.SCRIPT) A.pendingScript = A.openElements.current;
        A.openElements.pop(), A.insertionMode = A.originalInsertionMode
    }

    function TZ5(A, Q) {
        A._err(bF.eofInElementThatCanContainOnlyText), A.openElements.pop(), A.insertionMode = A.originalInsertionMode, A._processToken(Q)
    }

    function Pm(A, Q) {
        let B = A.openElements.currentTagName;
        if (B === UA.TABLE || B === UA.TBODY || B === UA.TFOOT || B === UA.THEAD || B === UA.TR) A.pendingCharacterTokens = [], A.hasNonWhitespacePendingCharacterToken = !1, A.originalInsertionMode = A.insertionMode, A.insertionMode = "IN_TABLE_TEXT_MODE", A._processToken(Q);
        else cR(A, Q)
    }

    function PZ5(A, Q) {
        A.openElements.clearBackToTableContext(), A.activeFormattingElements.insertMarker(), A._insertElement(Q, l2.HTML), A.insertionMode = "IN_CAPTION_MODE"
    }

    function SZ5(A, Q) {
        A.openElements.clearBackToTableContext(), A._insertElement(Q, l2.HTML), A.insertionMode = "IN_COLUMN_GROUP_MODE"
    }

    function xZ5(A, Q) {
        A.openElements.clearBackToTableContext(), A._insertFakeElement(UA.COLGROUP), A.insertionMode = "IN_COLUMN_GROUP_MODE", A._processToken(Q)
    }

    function yZ5(A, Q) {
        A.openElements.clearBackToTableContext(), A._insertElement(Q, l2.HTML), A.insertionMode = "IN_TABLE_BODY_MODE"
    }

    function vZ5(A, Q) {
        A.openElements.clearBackToTableContext(), A._insertFakeElement(UA.TBODY), A.insertionMode = "IN_TABLE_BODY_MODE", A._processToken(Q)
    }

    function kZ5(A, Q) {
        if (A.openElements.hasInTableScope(UA.TABLE)) A.openElements.popUntilTagNamePopped(UA.TABLE), A._resetInsertionMode(), A._processToken(Q)
    }

    function bZ5(A, Q) {
        let B = h1.getTokenAttr(Q, RG2.TYPE);
        if (B && B.toLowerCase() === "hidden") A._appendElement(Q, l2.HTML);
        else cR(A, Q);
        Q.ackSelfClosing = !0
    }

    function fZ5(A, Q) {
        if (!A.formElement && A.openElements.tmplCount === 0) A._insertElement(Q, l2.HTML), A.formElement = A.openElements.current, A.openElements.pop()
    }

    function FY0(A, Q) {
        let B = Q.tagName;
        switch (B.length) {
            case 2:
                if (B === UA.TD || B === UA.TH || B === UA.TR) vZ5(A, Q);
                else cR(A, Q);
                break;
            case 3:
                if (B === UA.COL) xZ5(A, Q);
                else cR(A, Q);
                break;
            case 4:
                if (B === UA.FORM) fZ5(A, Q);
                else cR(A, Q);
                break;
            case 5:
                if (B === UA.TABLE) kZ5(A, Q);
                else if (B === UA.STYLE) GD(A, Q);
                else if (B === UA.TBODY || B === UA.TFOOT || B === UA.THEAD) yZ5(A, Q);
                else if (B === UA.INPUT) bZ5(A, Q);
                else cR(A, Q);
                break;
            case 6:
                if (B === UA.SCRIPT) GD(A, Q);
                else cR(A, Q);
                break;
            case 7:
                if (B === UA.CAPTION) PZ5(A, Q);
                else cR(A, Q);
                break;
            case 8:
                if (B === UA.COLGROUP) SZ5(A, Q);
                else if (B === UA.TEMPLATE) GD(A, Q);
                else cR(A, Q);
                break;
            default:
                cR(A, Q)
        }
    }

    function EY0(A, Q) {
        let B = Q.tagName;
        if (B === UA.TABLE) {
            if (A.openElements.hasInTableScope(UA.TABLE)) A.openElements.popUntilTagNamePopped(UA.TABLE), A._resetInsertionMode()
        } else if (B === UA.TEMPLATE) T2A(A, Q);
        else if (B !== UA.BODY && B !== UA.CAPTION && B !== UA.COL && B !== UA.COLGROUP && B !== UA.HTML && B !== UA.TBODY && B !== UA.TD && B !== UA.TFOOT && B !== UA.TH && B !== UA.THEAD && B !== UA.TR) cR(A, Q)
    }

    function cR(A, Q) {
        let B = A.fosterParentingEnabled;
        A.fosterParentingEnabled = !0, A._processTokenInBodyMode(Q), A.fosterParentingEnabled = B
    }

    function hZ5(A, Q) {
        A.pendingCharacterTokens.push(Q)
    }

    function gZ5(A, Q) {
        A.pendingCharacterTokens.push(Q), A.hasNonWhitespacePendingCharacterToken = !0
    }

    function dPA(A, Q) {
        let B = 0;
        if (A.hasNonWhitespacePendingCharacterToken)
            for (; B < A.pendingCharacterTokens.length; B++) cR(A, A.pendingCharacterTokens[B]);
        else
            for (; B < A.pendingCharacterTokens.length; B++) A._insertCharacters(A.pendingCharacterTokens[B]);
        A.insertionMode = A.originalInsertionMode, A._processToken(Q)
    }

    function uZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.CAPTION || B === UA.COL || B === UA.COLGROUP || B === UA.TBODY || B === UA.TD || B === UA.TFOOT || B === UA.TH || B === UA.THEAD || B === UA.TR) {
            if (A.openElements.hasInTableScope(UA.CAPTION)) A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(UA.CAPTION), A.activeFormattingElements.clearToLastMarker(), A.insertionMode = "IN_TABLE_MODE", A._processToken(Q)
        } else hw(A, Q)
    }

    function mZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.CAPTION || B === UA.TABLE) {
            if (A.openElements.hasInTableScope(UA.CAPTION)) {
                if (A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(UA.CAPTION), A.activeFormattingElements.clearToLastMarker(), A.insertionMode = "IN_TABLE_MODE", B === UA.TABLE) A._processToken(Q)
            }
        } else if (B !== UA.BODY && B !== UA.COL && B !== UA.COLGROUP && B !== UA.HTML && B !== UA.TBODY && B !== UA.TD && B !== UA.TFOOT && B !== UA.TH && B !== UA.THEAD && B !== UA.TR) DY0(A, Q)
    }

    function dZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.HTML) hw(A, Q);
        else if (B === UA.COL) A._appendElement(Q, l2.HTML), Q.ackSelfClosing = !0;
        else if (B === UA.TEMPLATE) GD(A, Q);
        else N71(A, Q)
    }

    function pZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.COLGROUP) {
            if (A.openElements.currentTagName === UA.COLGROUP) A.openElements.pop(), A.insertionMode = "IN_TABLE_MODE"
        } else if (B === UA.TEMPLATE) T2A(A, Q);
        else if (B !== UA.COL) N71(A, Q)
    }

    function N71(A, Q) {
        if (A.openElements.currentTagName === UA.COLGROUP) A.openElements.pop(), A.insertionMode = "IN_TABLE_MODE", A._processToken(Q)
    }

    function cZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.TR) A.openElements.clearBackToTableBodyContext(), A._insertElement(Q, l2.HTML), A.insertionMode = "IN_ROW_MODE";
        else if (B === UA.TH || B === UA.TD) A.openElements.clearBackToTableBodyContext(), A._insertFakeElement(UA.TR), A.insertionMode = "IN_ROW_MODE", A._processToken(Q);
        else if (B === UA.CAPTION || B === UA.COL || B === UA.COLGROUP || B === UA.TBODY || B === UA.TFOOT || B === UA.THEAD) {
            if (A.openElements.hasTableBodyContextInTableScope()) A.openElements.clearBackToTableBodyContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_MODE", A._processToken(Q)
        } else FY0(A, Q)
    }

    function lZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.TBODY || B === UA.TFOOT || B === UA.THEAD) {
            if (A.openElements.hasInTableScope(B)) A.openElements.clearBackToTableBodyContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_MODE"
        } else if (B === UA.TABLE) {
            if (A.openElements.hasTableBodyContextInTableScope()) A.openElements.clearBackToTableBodyContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_MODE", A._processToken(Q)
        } else if (B !== UA.BODY && B !== UA.CAPTION && B !== UA.COL && B !== UA.COLGROUP || B !== UA.HTML && B !== UA.TD && B !== UA.TH && B !== UA.TR) EY0(A, Q)
    }

    function iZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.TH || B === UA.TD) A.openElements.clearBackToTableRowContext(), A._insertElement(Q, l2.HTML), A.insertionMode = "IN_CELL_MODE", A.activeFormattingElements.insertMarker();
        else if (B === UA.CAPTION || B === UA.COL || B === UA.COLGROUP || B === UA.TBODY || B === UA.TFOOT || B === UA.THEAD || B === UA.TR) {
            if (A.openElements.hasInTableScope(UA.TR)) A.openElements.clearBackToTableRowContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_BODY_MODE", A._processToken(Q)
        } else FY0(A, Q)
    }

    function nZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.TR) {
            if (A.openElements.hasInTableScope(UA.TR)) A.openElements.clearBackToTableRowContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_BODY_MODE"
        } else if (B === UA.TABLE) {
            if (A.openElements.hasInTableScope(UA.TR)) A.openElements.clearBackToTableRowContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_BODY_MODE", A._processToken(Q)
        } else if (B === UA.TBODY || B === UA.TFOOT || B === UA.THEAD) {
            if (A.openElements.hasInTableScope(B) || A.openElements.hasInTableScope(UA.TR)) A.openElements.clearBackToTableRowContext(), A.openElements.pop(), A.insertionMode = "IN_TABLE_BODY_MODE", A._processToken(Q)
        } else if (B !== UA.BODY && B !== UA.CAPTION && B !== UA.COL && B !== UA.COLGROUP || B !== UA.HTML && B !== UA.TD && B !== UA.TH) EY0(A, Q)
    }

    function aZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.CAPTION || B === UA.COL || B === UA.COLGROUP || B === UA.TBODY || B === UA.TD || B === UA.TFOOT || B === UA.TH || B === UA.THEAD || B === UA.TR) {
            if (A.openElements.hasInTableScope(UA.TD) || A.openElements.hasInTableScope(UA.TH)) A._closeTableCell(), A._processToken(Q)
        } else hw(A, Q)
    }

    function oZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.TD || B === UA.TH) {
            if (A.openElements.hasInTableScope(B)) A.openElements.generateImpliedEndTags(), A.openElements.popUntilTagNamePopped(B), A.activeFormattingElements.clearToLastMarker(), A.insertionMode = "IN_ROW_MODE"
        } else if (B === UA.TABLE || B === UA.TBODY || B === UA.TFOOT || B === UA.THEAD || B === UA.TR) {
            if (A.openElements.hasInTableScope(B)) A._closeTableCell(), A._processToken(Q)
        } else if (B !== UA.BODY && B !== UA.CAPTION && B !== UA.COL && B !== UA.COLGROUP && B !== UA.HTML) DY0(A, Q)
    }

    function jG2(A, Q) {
        let B = Q.tagName;
        if (B === UA.HTML) hw(A, Q);
        else if (B === UA.OPTION) {
            if (A.openElements.currentTagName === UA.OPTION) A.openElements.pop();
            A._insertElement(Q, l2.HTML)
        } else if (B === UA.OPTGROUP) {
            if (A.openElements.currentTagName === UA.OPTION) A.openElements.pop();
            if (A.openElements.currentTagName === UA.OPTGROUP) A.openElements.pop();
            A._insertElement(Q, l2.HTML)
        } else if (B === UA.INPUT || B === UA.KEYGEN || B === UA.TEXTAREA || B === UA.SELECT) {
            if (A.openElements.hasInSelectScope(UA.SELECT)) {
                if (A.openElements.popUntilTagNamePopped(UA.SELECT), A._resetInsertionMode(), B !== UA.SELECT) A._processToken(Q)
            }
        } else if (B === UA.SCRIPT || B === UA.TEMPLATE) GD(A, Q)
    }

    function TG2(A, Q) {
        let B = Q.tagName;
        if (B === UA.OPTGROUP) {
            let G = A.openElements.items[A.openElements.stackTop - 1],
                Z = G && A.treeAdapter.getTagName(G);
            if (A.openElements.currentTagName === UA.OPTION && Z === UA.OPTGROUP) A.openElements.pop();
            if (A.openElements.currentTagName === UA.OPTGROUP) A.openElements.pop()
        } else if (B === UA.OPTION) {
            if (A.openElements.currentTagName === UA.OPTION) A.openElements.pop()
        } else if (B === UA.SELECT && A.openElements.hasInSelectScope(UA.SELECT)) A.openElements.popUntilTagNamePopped(UA.SELECT), A._resetInsertionMode();
        else if (B === UA.TEMPLATE) T2A(A, Q)
    }

    function rZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.CAPTION || B === UA.TABLE || B === UA.TBODY || B === UA.TFOOT || B === UA.THEAD || B === UA.TR || B === UA.TD || B === UA.TH) A.openElements.popUntilTagNamePopped(UA.SELECT), A._resetInsertionMode(), A._processToken(Q);
        else jG2(A, Q)
    }

    function sZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.CAPTION || B === UA.TABLE || B === UA.TBODY || B === UA.TFOOT || B === UA.THEAD || B === UA.TR || B === UA.TD || B === UA.TH) {
            if (A.openElements.hasInTableScope(B)) A.openElements.popUntilTagNamePopped(UA.SELECT), A._resetInsertionMode(), A._processToken(Q)
        } else TG2(A, Q)
    }

    function tZ5(A, Q) {
        let B = Q.tagName;
        if (B === UA.BASE || B === UA.BASEFONT || B === UA.BGSOUND || B === UA.LINK || B === UA.META || B === UA.NOFRAMES || B === UA.SCRIPT || B === UA.STYLE || B === UA.TEMPLATE || B === UA.TITLE) GD(A, Q);
        else {
            let G = kG5[B] || "IN_BODY_MODE";
            A._popTmplInsertionMode(), A._pushTmplInsertionMode(G), A.insertionMode = G, A._processToken(Q)
        }
    }

    function eZ5(A, Q) {
        if (Q.tagName === UA.TEMPLATE) T2A(A, Q)
    }

    function PG2(A, Q) {
        if (A.openElements.tmplCount > 0) A.openElements.popUntilTagNamePopped(UA.TEMPLATE), A.activeFormattingElements.clearToLastMarker(), A._popTmplInsertionMode(), A._resetInsertionMode(), A._processToken(Q);
        else A.stopped = !0
    }

    function AY5(A, Q) {
        if (Q.tagName === UA.HTML) hw(A, Q);
        else L71(A, Q)
    }

    function QY5(A, Q) {
        if (Q.tagName === UA.HTML) {
            if (!A.fragmentContext) A.insertionMode = "AFTER_AFTER_BODY_MODE"
        } else L71(A, Q)
    }

    function L71(A, Q) {
        A.insertionMode = "IN_BODY_MODE", A._processToken(Q)
    }

    function BY5(A, Q) {
        let B = Q.tagName;
        if (B === UA.HTML) hw(A, Q);
        else if (B === UA.FRAMESET) A._insertElement(Q, l2.HTML);
        else if (B === UA.FRAME) A._appendElement(Q, l2.HTML), Q.ackSelfClosing = !0;
        else if (B === UA.NOFRAMES) GD(A, Q)
    }

    function GY5(A, Q) {
        if (Q.tagName === UA.FRAMESET && !A.openElements.isRootHtmlElementCurrent()) {
            if (A.openElements.pop(), !A.fragmentContext && A.openElements.currentTagName !== UA.FRAMESET) A.insertionMode = "AFTER_FRAMESET_MODE"
        }
    }

    function ZY5(A, Q) {
        let B = Q.tagName;
        if (B === UA.HTML) hw(A, Q);
        else if (B === UA.NOFRAMES) GD(A, Q)
    }

    function YY5(A, Q) {
        if (Q.tagName === UA.HTML) A.insertionMode = "AFTER_AFTER_FRAMESET_MODE"
    }

    function JY5(A, Q) {
        if (Q.tagName === UA.HTML) hw(A, Q);
        else q71(A, Q)
    }

    function q71(A, Q) {
        A.insertionMode = "IN_BODY_MODE", A._processToken(Q)
    }

    function XY5(A, Q) {
        let B = Q.tagName;
        if (B === UA.HTML) hw(A, Q);
        else if (B === UA.NOFRAMES) GD(A, Q)
    }

    function IY5(A, Q) {
        Q.chars = xG5.REPLACEMENT_CHARACTER, A._insertCharacters(Q)
    }

    function WY5(A, Q) {
        A._insertCharacters(Q), A.framesetOk = !1
    }

    function KY5(A, Q) {
        if (Pk.causesExit(Q) && !A.fragmentContext) {
            while (A.treeAdapter.getNamespaceURI(A.openElements.current) !== l2.HTML && !A._isIntegrationPoint(A.openElements.current)) A.openElements.pop();
            A._processToken(Q)
        } else {
            let B = A._getAdjustedCurrentElement(),
                G = A.treeAdapter.getNamespaceURI(B);
            if (G === l2.MATHML) Pk.adjustTokenMathMLAttrs(Q);
            else if (G === l2.SVG) Pk.adjustTokenSVGTagName(Q), Pk.adjustTokenSVGAttrs(Q);
            if (Pk.adjustTokenXMLAttrs(Q), Q.selfClosing) A._appendElement(Q, G);
            else A._insertElement(Q, G);
            Q.ackSelfClosing = !0
        }
    }

    function VY5(A, Q) {
        for (let B = A.openElements.stackTop; B > 0; B--) {
            let G = A.openElements.items[B];
            if (A.treeAdapter.getNamespaceURI(G) === l2.HTML) {
                A._processToken(Q);
                break
            }
            if (A.treeAdapter.getTagName(G).toLowerCase() === Q.tagName) {
                A.openElements.popUntilElementPopped(G);
                break
            }
        }
    }
});
