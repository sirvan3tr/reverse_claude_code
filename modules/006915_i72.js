var i72 = U((QIZ, l72) => {
    var JY0 = Tk(),
        p72 = gPA(),
        E75 = YY0(),
        z75 = d72(),
        C75 = wo(),
        XY0 = C75.TAG_NAMES;
    class c72 extends JY0 {
        constructor(A) {
            super(A);
            this.parser = A, this.treeAdapter = this.parser.treeAdapter, this.posTracker = null, this.lastStartTagToken = null, this.lastFosterParentingLocation = null, this.currentToken = null
        }
        _setStartLocation(A) {
            let Q = null;
            if (this.lastStartTagToken) Q = Object.assign({}, this.lastStartTagToken.location), Q.startTag = this.lastStartTagToken.location;
            this.treeAdapter.setNodeSourceCodeLocation(A, Q)
        }
        _setEndLocation(A, Q) {
            let B = this.treeAdapter.getNodeSourceCodeLocation(A);
            if (B) {
                if (Q.location) {
                    let G = Q.location,
                        Z = this.treeAdapter.getTagName(A);
                    if (Q.type === p72.END_TAG_TOKEN && Z === Q.tagName) B.endTag = Object.assign({}, G), B.endLine = G.endLine, B.endCol = G.endCol, B.endOffset = G.endOffset;
                    else B.endLine = G.startLine, B.endCol = G.startCol, B.endOffset = G.startOffset
                }
            }
        }
        _getOverriddenMethods(A, Q) {
            return {
                _bootstrap(B, G) {
                    Q._bootstrap.call(this, B, G), A.lastStartTagToken = null, A.lastFosterParentingLocation = null, A.currentToken = null;
                    let Z = JY0.install(this.tokenizer, E75);
                    A.posTracker = Z.posTracker, JY0.install(this.openElements, z75, {
                        onItemPop: function(Y) {
                            A._setEndLocation(Y, A.currentToken)
                        }
                    })
                },
                _runParsingLoop(B) {
                    Q._runParsingLoop.call(this, B);
                    for (let G = this.openElements.stackTop; G >= 0; G--) A._setEndLocation(this.openElements.items[G], A.currentToken)
                },
                _processTokenInForeignContent(B) {
                    A.currentToken = B, Q._processTokenInForeignContent.call(this, B)
                },
                _processToken(B) {
                    if (A.currentToken = B, Q._processToken.call(this, B), B.type === p72.END_TAG_TOKEN && (B.tagName === XY0.HTML || B.tagName === XY0.BODY && this.openElements.hasInScope(XY0.BODY)))
                        for (let Z = this.openElements.stackTop; Z >= 0; Z--) {
                            let Y = this.openElements.items[Z];
                            if (this.treeAdapter.getTagName(Y) === B.tagName) {
                                A._setEndLocation(Y, B);
                                break
                            }
                        }
                },
                _setDocumentType(B) {
                    Q._setDocumentType.call(this, B);
                    let G = this.treeAdapter.getChildNodes(this.document),
                        Z = G.length;
                    for (let Y = 0; Y < Z; Y++) {
                        let J = G[Y];
                        if (this.treeAdapter.isDocumentTypeNode(J)) {
                            this.treeAdapter.setNodeSourceCodeLocation(J, B.location);
                            break
                        }
                    }
                },
                _attachElementToTree(B) {
                    A._setStartLocation(B), A.lastStartTagToken = null, Q._attachElementToTree.call(this, B)
                },
                _appendElement(B, G) {
                    A.lastStartTagToken = B, Q._appendElement.call(this, B, G)
                },
                _insertElement(B, G) {
                    A.lastStartTagToken = B, Q._insertElement.call(this, B, G)
                },
                _insertTemplate(B) {
                    A.lastStartTagToken = B, Q._insertTemplate.call(this, B);
                    let G = this.treeAdapter.getTemplateContent(this.openElements.current);
                    this.treeAdapter.setNodeSourceCodeLocation(G, null)
                },
                _insertFakeRootElement() {
                    Q._insertFakeRootElement.call(this), this.treeAdapter.setNodeSourceCodeLocation(this.openElements.current, null)
                },
                _appendCommentNode(B, G) {
                    Q._appendCommentNode.call(this, B, G);
                    let Z = this.treeAdapter.getChildNodes(G),
                        Y = Z[Z.length - 1];
                    this.treeAdapter.setNodeSourceCodeLocation(Y, B.location)
                },
                _findFosterParentingLocation() {
                    return A.lastFosterParentingLocation = Q._findFosterParentingLocation.call(this), A.lastFosterParentingLocation
                },
                _insertCharacters(B) {
                    Q._insertCharacters.call(this, B);
                    let G = this._shouldFosterParentOnInsertion(),
                        Z = G && A.lastFosterParentingLocation.parent || this.openElements.currentTmplContent || this.openElements.current,
                        Y = this.treeAdapter.getChildNodes(Z),
                        J = G && A.lastFosterParentingLocation.beforeElement ? Y.indexOf(A.lastFosterParentingLocation.beforeElement) - 1 : Y.length - 1,
                        X = Y[J],
                        I = this.treeAdapter.getNodeSourceCodeLocation(X);
                    if (I) I.endLine = B.location.endLine, I.endCol = B.location.endCol, I.endOffset = B.location.endOffset;
                    else this.treeAdapter.setNodeSourceCodeLocation(X, B.location)
                }
            }
        }
    }
    l72.exports = c72
});
