var kG2 = U((FIZ, vG2) => {
    var HY5 = IY0(),
        DY5 = WY0(),
        FY5 = KY0(),
        yG2 = wo(),
        tZ = yG2.TAG_NAMES,
        O71 = yG2.NAMESPACES,
        EY5 = {
            treeAdapter: HY5
        },
        zY5 = /&/g,
        CY5 = /\u00a0/g,
        $Y5 = /"/g,
        UY5 = /</g,
        wY5 = />/g;
    class aPA {
        constructor(A, Q) {
            this.options = DY5(EY5, Q), this.treeAdapter = this.options.treeAdapter, this.html = "", this.startNode = A
        }
        serialize() {
            return this._serializeChildNodes(this.startNode), this.html
        }
        _serializeChildNodes(A) {
            let Q = this.treeAdapter.getChildNodes(A);
            if (Q)
                for (let B = 0, G = Q.length; B < G; B++) {
                    let Z = Q[B];
                    if (this.treeAdapter.isElementNode(Z)) this._serializeElement(Z);
                    else if (this.treeAdapter.isTextNode(Z)) this._serializeTextNode(Z);
                    else if (this.treeAdapter.isCommentNode(Z)) this._serializeCommentNode(Z);
                    else if (this.treeAdapter.isDocumentTypeNode(Z)) this._serializeDocumentTypeNode(Z)
                }
        }
        _serializeElement(A) {
            let Q = this.treeAdapter.getTagName(A),
                B = this.treeAdapter.getNamespaceURI(A);
            if (this.html += "<" + Q, this._serializeAttributes(A), this.html += ">", Q !== tZ.AREA && Q !== tZ.BASE && Q !== tZ.BASEFONT && Q !== tZ.BGSOUND && Q !== tZ.BR && Q !== tZ.COL && Q !== tZ.EMBED && Q !== tZ.FRAME && Q !== tZ.HR && Q !== tZ.IMG && Q !== tZ.INPUT && Q !== tZ.KEYGEN && Q !== tZ.LINK && Q !== tZ.META && Q !== tZ.PARAM && Q !== tZ.SOURCE && Q !== tZ.TRACK && Q !== tZ.WBR) {
                let G = Q === tZ.TEMPLATE && B === O71.HTML ? this.treeAdapter.getTemplateContent(A) : A;
                this._serializeChildNodes(G), this.html += "</" + Q + ">"
            }
        }
        _serializeAttributes(A) {
            let Q = this.treeAdapter.getAttrList(A);
            for (let B = 0, G = Q.length; B < G; B++) {
                let Z = Q[B],
                    Y = aPA.escapeString(Z.value, !0);
                if (this.html += " ", !Z.namespace) this.html += Z.name;
                else if (Z.namespace === O71.XML) this.html += "xml:" + Z.name;
                else if (Z.namespace === O71.XMLNS) {
                    if (Z.name !== "xmlns") this.html += "xmlns:";
                    this.html += Z.name
                } else if (Z.namespace === O71.XLINK) this.html += "xlink:" + Z.name;
                else this.html += Z.prefix + ":" + Z.name;
                this.html += '="' + Y + '"'
            }
        }
        _serializeTextNode(A) {
            let Q = this.treeAdapter.getTextNodeContent(A),
                B = this.treeAdapter.getParentNode(A),
                G = void 0;
            if (B && this.treeAdapter.isElementNode(B)) G = this.treeAdapter.getTagName(B);
            if (G === tZ.STYLE || G === tZ.SCRIPT || G === tZ.XMP || G === tZ.IFRAME || G === tZ.NOEMBED || G === tZ.NOFRAMES || G === tZ.PLAINTEXT || G === tZ.NOSCRIPT) this.html += Q;
            else this.html += aPA.escapeString(Q, !1)
        }
        _serializeCommentNode(A) {
            this.html += "<!--" + this.treeAdapter.getCommentNodeContent(A) + "-->"
        }
        _serializeDocumentTypeNode(A) {
            let Q = this.treeAdapter.getDocumentTypeNodeName(A);
            this.html += "<" + FY5.serializeContent(Q, null, null) + ">"
        }
    }
    aPA.escapeString = function(A, Q) {
        if (A = A.replace(zY5, "&amp;").replace(CY5, "&nbsp;"), Q) A = A.replace($Y5, "&quot;");
        else A = A.replace(UY5, "&lt;").replace(wY5, "&gt;");
        return A
    };
    vG2.exports = aPA
});
