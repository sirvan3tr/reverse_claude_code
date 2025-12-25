var Ig2 = U((fl5) => {
    var Zg2 = qvA(),
        Yg2 = qI1(),
        qlZ = iz0(),
        Jg2 = lz0();
    fl5.createDOMImplementation = function() {
        return new Zg2(null)
    };
    fl5.createDocument = function(A, Q) {
        if (A || Q) {
            var B = new Yg2;
            return B.parse(A || "", !0), B.document()
        }
        return new Zg2(null).createHTMLDocument("")
    };
    fl5.createIncrementalHTMLParser = function() {
        var A = new Yg2;
        return {
            write: function(Q) {
                if (Q.length > 0) A.parse(Q, !1, function() {
                    return !0
                })
            },
            end: function(Q) {
                A.parse(Q || "", !0, function() {
                    return !0
                })
            },
            process: function(Q) {
                return A.parse("", !1, Q)
            },
            document: function() {
                return A.document()
            }
        }
    };
    fl5.createWindow = function(A, Q) {
        var B = fl5.createDocument(A);
        if (Q !== void 0) B._address = Q;
        return new Jg2.Window(B)
    };
    fl5.impl = Jg2
});
