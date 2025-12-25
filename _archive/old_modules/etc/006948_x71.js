var x71 = U((fK) => {
    var UZ2 = fK && fK.__createBinding || (Object.create ? function(A, Q, B, G) {
            if (G === void 0) G = B;
            Object.defineProperty(A, G, {
                enumerable: !0,
                get: function() {
                    return Q[B]
                }
            })
        } : function(A, Q, B, G) {
            if (G === void 0) G = B;
            A[G] = Q[B]
        }),
        fJ5 = fK && fK.__setModuleDefault || (Object.create ? function(A, Q) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: Q
            })
        } : function(A, Q) {
            A.default = Q
        }),
        wZ2 = fK && fK.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var Q = {};
            if (A != null) {
                for (var B in A)
                    if (B !== "default" && Object.prototype.hasOwnProperty.call(A, B)) UZ2(Q, A, B)
            }
            return fJ5(Q, A), Q
        },
        hJ5 = fK && fK.__exportStar || function(A, Q) {
            for (var B in A)
                if (B !== "default" && !Object.prototype.hasOwnProperty.call(Q, B)) UZ2(Q, A, B)
        },
        gJ5 = fK && fK.__importDefault || function(A) {
            return A && A.__esModule ? A : {
                default: A
            }
        };
    Object.defineProperty(fK, "__esModule", {
        value: !0
    });
    fK.supportsLanguage = fK.listLanguages = fK.highlight = void 0;
    var S71 = wZ2(EU1()),
        uJ5 = wZ2(fG2()),
        mJ5 = gJ5(iG2()),
        P71 = RY0();

    function _Y0(A, Q, B) {
        if (Q === void 0) Q = {};
        switch (A.type) {
            case "text": {
                var G = A.data;
                if (B === void 0) return (Q.default || P71.DEFAULT_THEME.default || P71.plain)(G);
                return G
            }
            case "tag": {
                var Z = /hljs-(\w+)/.exec(A.attribs.class);
                if (Z) {
                    var Y = Z[1],
                        J = A.childNodes.map(function(X) {
                            return _Y0(X, Q, Y)
                        }).join("");
                    return (Q[Y] || P71.DEFAULT_THEME[Y] || P71.plain)(J)
                }
                return A.childNodes.map(function(X) {
                    return _Y0(X, Q)
                }).join("")
            }
        }
        throw Error("Invalid node type " + A.type)
    }

    function dJ5(A, Q) {
        if (Q === void 0) Q = {};
        var B = uJ5.parseFragment(A, {
            treeAdapter: mJ5.default
        });
        return B.childNodes.map(function(G) {
            return _Y0(G, Q)
        }).join("")
    }

    function qZ2(A, Q) {
        if (Q === void 0) Q = {};
        var B;
        if (Q.language) B = S71.highlight(A, {
            language: Q.language,
            ignoreIllegals: Q.ignoreIllegals
        }).value;
        else B = S71.highlightAuto(A, Q.languageSubset).value;
        return dJ5(B, Q.theme)
    }
    fK.highlight = qZ2;

    function pJ5() {
        return S71.listLanguages()
    }
    fK.listLanguages = pJ5;

    function cJ5(A) {
        return !!S71.getLanguage(A)
    }
    fK.supportsLanguage = cJ5;
    fK.default = qZ2;
    hJ5(RY0(), fK)
});
