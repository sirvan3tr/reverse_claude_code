var j02 = U((l9Z, _02) => {
    var we3 = I31().FilterCSS,
        _R = y50(),
        M02 = v50(),
        qe3 = M02.parseTag,
        Ne3 = M02.parseAttr,
        D31 = W31();

    function H31(A) {
        return A === void 0 || A === null
    }

    function Le3(A) {
        var Q = D31.spaceIndex(A);
        if (Q === -1) return {
            html: "",
            closing: A[A.length - 2] === "/"
        };
        A = D31.trim(A.slice(Q + 1, -1));
        var B = A[A.length - 1] === "/";
        if (B) A = D31.trim(A.slice(0, -1));
        return {
            html: A,
            closing: B
        }
    }

    function Oe3(A) {
        var Q = {};
        for (var B in A) Q[B] = A[B];
        return Q
    }

    function Me3(A) {
        var Q = {};
        for (var B in A)
            if (Array.isArray(A[B])) Q[B.toLowerCase()] = A[B].map(function(G) {
                return G.toLowerCase()
            });
            else Q[B.toLowerCase()] = A[B];
        return Q
    }

    function R02(A) {
        if (A = Oe3(A || {}), A.stripIgnoreTag) {
            if (A.onIgnoreTag) console.error('Notes: cannot use these two options "stripIgnoreTag" and "onIgnoreTag" at the same time');
            A.onIgnoreTag = _R.onIgnoreTagStripAll
        }
        if (A.whiteList || A.allowList) A.whiteList = Me3(A.whiteList || A.allowList);
        else A.whiteList = _R.whiteList;
        if (this.attributeWrapSign = A.singleQuotedAttributeValue === !0 ? "'" : _R.attributeWrapSign, A.onTag = A.onTag || _R.onTag, A.onTagAttr = A.onTagAttr || _R.onTagAttr, A.onIgnoreTag = A.onIgnoreTag || _R.onIgnoreTag, A.onIgnoreTagAttr = A.onIgnoreTagAttr || _R.onIgnoreTagAttr, A.safeAttrValue = A.safeAttrValue || _R.safeAttrValue, A.escapeHtml = A.escapeHtml || _R.escapeHtml, this.options = A, A.css === !1) this.cssFilter = !1;
        else A.css = A.css || {}, this.cssFilter = new we3(A.css)
    }
    R02.prototype.process = function(A) {
        if (A = A || "", A = A.toString(), !A) return "";
        var Q = this,
            B = Q.options,
            G = B.whiteList,
            Z = B.onTag,
            Y = B.onIgnoreTag,
            J = B.onTagAttr,
            X = B.onIgnoreTagAttr,
            I = B.safeAttrValue,
            W = B.escapeHtml,
            K = Q.attributeWrapSign,
            V = Q.cssFilter;
        if (B.stripBlankChar) A = _R.stripBlankChar(A);
        if (!B.allowCommentTag) A = _R.stripCommentTag(A);
        var H = !1;
        if (B.stripIgnoreTagBody) H = _R.StripTagBody(B.stripIgnoreTagBody, Y), Y = H.onIgnoreTag;
        var D = qe3(A, function(F, E, z, $, L) {
            var N = {
                    sourcePosition: F,
                    position: E,
                    isClosing: L,
                    isWhite: Object.prototype.hasOwnProperty.call(G, z)
                },
                M = Z(z, $, N);
            if (!H31(M)) return M;
            if (N.isWhite) {
                if (N.isClosing) return "</" + z + ">";
                var R = Le3($),
                    j = G[z],
                    P = Ne3(R.html, function(b, S) {
                        var u = D31.indexOf(j, b) !== -1,
                            g = J(z, b, S, u);
                        if (!H31(g)) return g;
                        if (u)
                            if (S = I(z, b, S, V), S) return b + "=" + K + S + K;
                            else return b;
                        else {
                            if (g = X(z, b, S, u), !H31(g)) return g;
                            return
                        }
                    });
                if ($ = "<" + z, P) $ += " " + P;
                if (R.closing) $ += " /";
                return $ += ">", $
            } else {
                if (M = Y(z, $, N), !H31(M)) return M;
                return W($)
            }
        }, W);
        if (H) D = H.remove(D);
        return D
    };
    _02.exports = R02
});
