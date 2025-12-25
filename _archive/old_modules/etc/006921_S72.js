var S72 = U((oXZ, P72) => {
    var j72 = wo(),
        jB = j72.TAG_NAMES,
        qZ = j72.NAMESPACES;

    function _72(A) {
        switch (A.length) {
            case 1:
                return A === jB.P;
            case 2:
                return A === jB.RB || A === jB.RP || A === jB.RT || A === jB.DD || A === jB.DT || A === jB.LI;
            case 3:
                return A === jB.RTC;
            case 6:
                return A === jB.OPTION;
            case 8:
                return A === jB.OPTGROUP
        }
        return !1
    }

    function V75(A) {
        switch (A.length) {
            case 1:
                return A === jB.P;
            case 2:
                return A === jB.RB || A === jB.RP || A === jB.RT || A === jB.DD || A === jB.DT || A === jB.LI || A === jB.TD || A === jB.TH || A === jB.TR;
            case 3:
                return A === jB.RTC;
            case 5:
                return A === jB.TBODY || A === jB.TFOOT || A === jB.THEAD;
            case 6:
                return A === jB.OPTION;
            case 7:
                return A === jB.CAPTION;
            case 8:
                return A === jB.OPTGROUP || A === jB.COLGROUP
        }
        return !1
    }

    function z71(A, Q) {
        switch (A.length) {
            case 2:
                if (A === jB.TD || A === jB.TH) return Q === qZ.HTML;
                else if (A === jB.MI || A === jB.MO || A === jB.MN || A === jB.MS) return Q === qZ.MATHML;
                break;
            case 4:
                if (A === jB.HTML) return Q === qZ.HTML;
                else if (A === jB.DESC) return Q === qZ.SVG;
                break;
            case 5:
                if (A === jB.TABLE) return Q === qZ.HTML;
                else if (A === jB.MTEXT) return Q === qZ.MATHML;
                else if (A === jB.TITLE) return Q === qZ.SVG;
                break;
            case 6:
                return (A === jB.APPLET || A === jB.OBJECT) && Q === qZ.HTML;
            case 7:
                return (A === jB.CAPTION || A === jB.MARQUEE) && Q === qZ.HTML;
            case 8:
                return A === jB.TEMPLATE && Q === qZ.HTML;
            case 13:
                return A === jB.FOREIGN_OBJECT && Q === qZ.SVG;
            case 14:
                return A === jB.ANNOTATION_XML && Q === qZ.MATHML
        }
        return !1
    }
    class T72 {
        constructor(A, Q) {
            this.stackTop = -1, this.items = [], this.current = A, this.currentTagName = null, this.currentTmplContent = null, this.tmplCount = 0, this.treeAdapter = Q
        }
        _indexOf(A) {
            let Q = -1;
            for (let B = this.stackTop; B >= 0; B--)
                if (this.items[B] === A) {
                    Q = B;
                    break
                } return Q
        }
        _isInTemplate() {
            return this.currentTagName === jB.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === qZ.HTML
        }
        _updateCurrentElement() {
            this.current = this.items[this.stackTop], this.currentTagName = this.current && this.treeAdapter.getTagName(this.current), this.currentTmplContent = this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : null
        }
        push(A) {
            if (this.items[++this.stackTop] = A, this._updateCurrentElement(), this._isInTemplate()) this.tmplCount++
        }
        pop() {
            if (this.stackTop--, this.tmplCount > 0 && this._isInTemplate()) this.tmplCount--;
            this._updateCurrentElement()
        }
        replace(A, Q) {
            let B = this._indexOf(A);
            if (this.items[B] = Q, B === this.stackTop) this._updateCurrentElement()
        }
        insertAfter(A, Q) {
            let B = this._indexOf(A) + 1;
            if (this.items.splice(B, 0, Q), B === ++this.stackTop) this._updateCurrentElement()
        }
        popUntilTagNamePopped(A) {
            while (this.stackTop > -1) {
                let Q = this.currentTagName,
                    B = this.treeAdapter.getNamespaceURI(this.current);
                if (this.pop(), Q === A && B === qZ.HTML) break
            }
        }
        popUntilElementPopped(A) {
            while (this.stackTop > -1) {
                let Q = this.current;
                if (this.pop(), Q === A) break
            }
        }
        popUntilNumberedHeaderPopped() {
            while (this.stackTop > -1) {
                let A = this.currentTagName,
                    Q = this.treeAdapter.getNamespaceURI(this.current);
                if (this.pop(), A === jB.H1 || A === jB.H2 || A === jB.H3 || A === jB.H4 || A === jB.H5 || A === jB.H6 && Q === qZ.HTML) break
            }
        }
        popUntilTableCellPopped() {
            while (this.stackTop > -1) {
                let A = this.currentTagName,
                    Q = this.treeAdapter.getNamespaceURI(this.current);
                if (this.pop(), A === jB.TD || A === jB.TH && Q === qZ.HTML) break
            }
        }
        popAllUpToHtmlElement() {
            this.stackTop = 0, this._updateCurrentElement()
        }
        clearBackToTableContext() {
            while (this.currentTagName !== jB.TABLE && this.currentTagName !== jB.TEMPLATE && this.currentTagName !== jB.HTML || this.treeAdapter.getNamespaceURI(this.current) !== qZ.HTML) this.pop()
        }
        clearBackToTableBodyContext() {
            while (this.currentTagName !== jB.TBODY && this.currentTagName !== jB.TFOOT && this.currentTagName !== jB.THEAD && this.currentTagName !== jB.TEMPLATE && this.currentTagName !== jB.HTML || this.treeAdapter.getNamespaceURI(this.current) !== qZ.HTML) this.pop()
        }
        clearBackToTableRowContext() {
            while (this.currentTagName !== jB.TR && this.currentTagName !== jB.TEMPLATE && this.currentTagName !== jB.HTML || this.treeAdapter.getNamespaceURI(this.current) !== qZ.HTML) this.pop()
        }
        remove(A) {
            for (let Q = this.stackTop; Q >= 0; Q--)
                if (this.items[Q] === A) {
                    this.items.splice(Q, 1), this.stackTop--, this._updateCurrentElement();
                    break
                }
        }
        tryPeekProperlyNestedBodyElement() {
            let A = this.items[1];
            return A && this.treeAdapter.getTagName(A) === jB.BODY ? A : null
        }
        contains(A) {
            return this._indexOf(A) > -1
        }
        getCommonAncestor(A) {
            let Q = this._indexOf(A);
            return --Q >= 0 ? this.items[Q] : null
        }
        isRootHtmlElementCurrent() {
            return this.stackTop === 0 && this.currentTagName === jB.HTML
        }
        hasInScope(A) {
            for (let Q = this.stackTop; Q >= 0; Q--) {
                let B = this.treeAdapter.getTagName(this.items[Q]),
                    G = this.treeAdapter.getNamespaceURI(this.items[Q]);
                if (B === A && G === qZ.HTML) return !0;
                if (z71(B, G)) return !1
            }
            return !0
        }
        hasNumberedHeaderInScope() {
            for (let A = this.stackTop; A >= 0; A--) {
                let Q = this.treeAdapter.getTagName(this.items[A]),
                    B = this.treeAdapter.getNamespaceURI(this.items[A]);
                if ((Q === jB.H1 || Q === jB.H2 || Q === jB.H3 || Q === jB.H4 || Q === jB.H5 || Q === jB.H6) && B === qZ.HTML) return !0;
                if (z71(Q, B)) return !1
            }
            return !0
        }
        hasInListItemScope(A) {
            for (let Q = this.stackTop; Q >= 0; Q--) {
                let B = this.treeAdapter.getTagName(this.items[Q]),
                    G = this.treeAdapter.getNamespaceURI(this.items[Q]);
                if (B === A && G === qZ.HTML) return !0;
                if ((B === jB.UL || B === jB.OL) && G === qZ.HTML || z71(B, G)) return !1
            }
            return !0
        }
        hasInButtonScope(A) {
            for (let Q = this.stackTop; Q >= 0; Q--) {
                let B = this.treeAdapter.getTagName(this.items[Q]),
                    G = this.treeAdapter.getNamespaceURI(this.items[Q]);
                if (B === A && G === qZ.HTML) return !0;
                if (B === jB.BUTTON && G === qZ.HTML || z71(B, G)) return !1
            }
            return !0
        }
        hasInTableScope(A) {
            for (let Q = this.stackTop; Q >= 0; Q--) {
                let B = this.treeAdapter.getTagName(this.items[Q]);
                if (this.treeAdapter.getNamespaceURI(this.items[Q]) !== qZ.HTML) continue;
                if (B === A) return !0;
                if (B === jB.TABLE || B === jB.TEMPLATE || B === jB.HTML) return !1
            }
            return !0
        }
        hasTableBodyContextInTableScope() {
            for (let A = this.stackTop; A >= 0; A--) {
                let Q = this.treeAdapter.getTagName(this.items[A]);
                if (this.treeAdapter.getNamespaceURI(this.items[A]) !== qZ.HTML) continue;
                if (Q === jB.TBODY || Q === jB.THEAD || Q === jB.TFOOT) return !0;
                if (Q === jB.TABLE || Q === jB.HTML) return !1
            }
            return !0
        }
        hasInSelectScope(A) {
            for (let Q = this.stackTop; Q >= 0; Q--) {
                let B = this.treeAdapter.getTagName(this.items[Q]);
                if (this.treeAdapter.getNamespaceURI(this.items[Q]) !== qZ.HTML) continue;
                if (B === A) return !0;
                if (B !== jB.OPTION && B !== jB.OPTGROUP) return !1
            }
            return !0
        }
        generateImpliedEndTags() {
            while (_72(this.currentTagName)) this.pop()
        }
        generateImpliedEndTagsThoroughly() {
            while (V75(this.currentTagName)) this.pop()
        }
        generateImpliedEndTagsWithExclusion(A) {
            while (_72(this.currentTagName) && this.currentTagName !== A) this.pop()
        }
    }
    P72.exports = T72
});
