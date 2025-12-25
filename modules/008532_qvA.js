var qvA = U((zlZ, oh2) => {
    oh2.exports = ah2;
    var ih2 = HI1(),
        nh2 = FI1(),
        _l5 = qI1(),
        NI1 = jI(),
        jl5 = sX1();

    function ah2(A) {
        this.contextObject = A
    }
    var Tl5 = {
        xml: {
            "": !0,
            "1.0": !0,
            "2.0": !0
        },
        core: {
            "": !0,
            "2.0": !0
        },
        html: {
            "": !0,
            "1.0": !0,
            "2.0": !0
        },
        xhtml: {
            "": !0,
            "1.0": !0,
            "2.0": !0
        }
    };
    ah2.prototype = {
        hasFeature: function(Q, B) {
            var G = Tl5[(Q || "").toLowerCase()];
            return G && G[B || ""] || !1
        },
        createDocumentType: function(Q, B, G) {
            if (!jl5.isValidQName(Q)) NI1.InvalidCharacterError();
            return new nh2(this.contextObject, Q, B, G)
        },
        createDocument: function(Q, B, G) {
            var Z = new ih2(!1, null),
                Y;
            if (B) Y = Z.createElementNS(Q, B);
            else Y = null;
            if (G) Z.appendChild(G);
            if (Y) Z.appendChild(Y);
            if (Q === NI1.NAMESPACE.HTML) Z._contentType = "application/xhtml+xml";
            else if (Q === NI1.NAMESPACE.SVG) Z._contentType = "image/svg+xml";
            else Z._contentType = "application/xml";
            return Z
        },
        createHTMLDocument: function(Q) {
            var B = new ih2(!0, null);
            B.appendChild(new nh2(B, "html"));
            var G = B.createElement("html");
            B.appendChild(G);
            var Z = B.createElement("head");
            if (G.appendChild(Z), Q !== void 0) {
                var Y = B.createElement("title");
                Z.appendChild(Y), Y.appendChild(B.createTextNode(Q))
            }
            return G.appendChild(B.createElement("body")), B.modclock = 1, B
        },
        mozSetOutputMutationHandler: function(A, Q) {
            A.mutationHandler = Q
        },
        mozGetInputMutationHandler: function(A) {
            NI1.nyi()
        },
        mozHTMLParser: _l5
    }
});
