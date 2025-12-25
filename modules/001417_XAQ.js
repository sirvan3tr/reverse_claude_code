var XAQ = U((JAQ) => {
    Object.defineProperty(JAQ, "__esModule", {
        value: !0
    });
    var ee0 = /^[a-zA-Z:_][a-zA-Z0-9:_.-]*$/,
        gU1 = {
            revert: function() {}
        },
        ouA = new Map,
        hU1 = new Set;

    function ruA(A) {
        var Q = ouA.get(A);
        return Q || ouA.set(A, Q = {
            element: A,
            attributes: {}
        }), Q
    }

    function suA(A, Q, B, G, Z) {
        var Y = B(A),
            J = {
                isDirty: !1,
                originalValue: Y,
                virtualValue: Y,
                mutations: [],
                el: A,
                _positionTimeout: null,
                observer: new MutationObserver(function() {
                    if (Q !== "position" || !J._positionTimeout) {
                        Q === "position" && (J._positionTimeout = setTimeout(function() {
                            J._positionTimeout = null
                        }, 1000));
                        var X = B(A);
                        Q === "position" && X.parentNode === J.virtualValue.parentNode && X.insertBeforeNode === J.virtualValue.insertBeforeNode || X !== J.virtualValue && (J.originalValue = X, Z(J))
                    }
                }),
                mutationRunner: Z,
                setValue: G,
                getCurrentValue: B
            };
        return Q === "position" && A.parentNode ? J.observer.observe(A.parentNode, {
            childList: !0,
            subtree: !0,
            attributes: !1,
            characterData: !1
        }) : J.observer.observe(A, function(X) {
            return X === "html" ? {
                childList: !0,
                subtree: !0,
                attributes: !0,
                characterData: !0
            } : {
                childList: !1,
                subtree: !1,
                attributes: !0,
                attributeFilter: [X]
            }
        }(Q)), J
    }

    function tuA(A, Q) {
        var B = Q.getCurrentValue(Q.el);
        Q.virtualValue = A, A && typeof A != "string" ? B && A.parentNode === B.parentNode && A.insertBeforeNode === B.insertBeforeNode || (Q.isDirty = !0, re0()) : A !== B && (Q.isDirty = !0, re0())
    }

    function te9(A) {
        var Q = A.originalValue;
        A.mutations.forEach(function(B) {
            return Q = B.mutate(Q)
        }), tuA(function(B) {
            return iuA || (iuA = document.createElement("div")), iuA.innerHTML = B, iuA.innerHTML
        }(Q), A)
    }

    function ee9(A) {
        var Q = new Set(A.originalValue.split(/\s+/).filter(Boolean));
        A.mutations.forEach(function(B) {
            return B.mutate(Q)
        }), tuA(Array.from(Q).filter(Boolean).join(" "), A)
    }

    function AA4(A) {
        var Q = A.originalValue;
        A.mutations.forEach(function(B) {
            return Q = B.mutate(Q)
        }), tuA(Q, A)
    }

    function QA4(A) {
        var Q = A.originalValue;
        A.mutations.forEach(function(B) {
            var G = function(Z) {
                var Y = Z.insertBeforeSelector,
                    J = document.querySelector(Z.parentSelector);
                if (!J) return null;
                var X = Y ? document.querySelector(Y) : null;
                return Y && !X ? null : {
                    parentNode: J,
                    insertBeforeNode: X
                }
            }(B.mutate());
            Q = G || Q
        }), tuA(Q, A)
    }
    var BA4 = function(A) {
            return A.innerHTML
        },
        GA4 = function(A, Q) {
            return A.innerHTML = Q
        };

    function AAQ(A) {
        var Q = ruA(A);
        return Q.html || (Q.html = suA(A, "html", BA4, GA4, te9)), Q.html
    }
    var ZA4 = function(A) {
            return {
                parentNode: A.parentElement,
                insertBeforeNode: A.nextElementSibling
            }
        },
        YA4 = function(A, Q) {
            Q.insertBeforeNode && !Q.parentNode.contains(Q.insertBeforeNode) || Q.parentNode.insertBefore(A, Q.insertBeforeNode)
        };

    function QAQ(A) {
        var Q = ruA(A);
        return Q.position || (Q.position = suA(A, "position", ZA4, YA4, QA4)), Q.position
    }
    var iuA, zzA, JA4 = function(A, Q) {
            return Q ? A.className = Q : A.removeAttribute("class")
        },
        XA4 = function(A) {
            return A.className
        };

    function BAQ(A) {
        var Q = ruA(A);
        return Q.classes || (Q.classes = suA(A, "class", XA4, JA4, ee9)), Q.classes
    }

    function GAQ(A, Q) {
        var B, G = ruA(A);
        return G.attributes[Q] || (G.attributes[Q] = suA(A, Q, (B = Q, function(Z) {
            var Y;
            return (Y = Z.getAttribute(B)) != null ? Y : null
        }), function(Z) {
            return function(Y, J) {
                return J !== null ? Y.setAttribute(Z, J) : Y.removeAttribute(Z)
            }
        }(Q), AA4)), G.attributes[Q]
    }

    function nuA(A, Q, B) {
        if (B.isDirty) {
            B.isDirty = !1;
            var G = B.virtualValue;
            B.mutations.length || function(Z, Y) {
                var J, X, I = ouA.get(Z);
                if (I)
                    if (Y === "html")(J = I.html) == null || (X = J.observer) == null || X.disconnect(), delete I.html;
                    else if (Y === "class") {
                    var W, K;
                    (W = I.classes) == null || (K = W.observer) == null || K.disconnect(), delete I.classes
                } else if (Y === "position") {
                    var V, H;
                    (V = I.position) == null || (H = V.observer) == null || H.disconnect(), delete I.position
                } else {
                    var D, F, E;
                    (D = I.attributes) == null || (F = D[Y]) == null || (E = F.observer) == null || E.disconnect(), delete I.attributes[Y]
                }
            }(A, Q), B.setValue(A, G)
        }
    }

    function IA4(A, Q) {
        A.html && nuA(Q, "html", A.html), A.classes && nuA(Q, "class", A.classes), A.position && nuA(Q, "position", A.position), Object.keys(A.attributes).forEach(function(B) {
            nuA(Q, B, A.attributes[B])
        })
    }

    function re0() {
        ouA.forEach(IA4)
    }

    function ZAQ(A) {
        if (A.kind !== "position" || A.elements.size !== 1) {
            var Q = new Set(A.elements);
            document.querySelectorAll(A.selector).forEach(function(B) {
                Q.has(B) || (A.elements.add(B), function(G, Z) {
                    var Y = null;
                    G.kind === "html" ? Y = AAQ(Z) : G.kind === "class" ? Y = BAQ(Z) : G.kind === "attribute" ? Y = GAQ(Z, G.attribute) : G.kind === "position" && (Y = QAQ(Z)), Y && (Y.mutations.push(G), Y.mutationRunner(Y))
                }(A, B))
            })
        }
    }

    function se0() {
        hU1.forEach(ZAQ)
    }

    function YAQ() {
        typeof document < "u" && (zzA || (zzA = new MutationObserver(function() {
            se0()
        })), se0(), zzA.observe(document.documentElement, {
            childList: !0,
            subtree: !0,
            attributes: !1,
            characterData: !1
        }))
    }

    function euA(A) {
        return typeof document > "u" ? gU1 : (hU1.add(A), ZAQ(A), {
            revert: function() {
                var Q;
                (Q = A).elements.forEach(function(B) {
                    return function(G, Z) {
                        var Y = null;
                        if (G.kind === "html" ? Y = AAQ(Z) : G.kind === "class" ? Y = BAQ(Z) : G.kind === "attribute" ? Y = GAQ(Z, G.attribute) : G.kind === "position" && (Y = QAQ(Z)), Y) {
                            var J = Y.mutations.indexOf(G);
                            J !== -1 && Y.mutations.splice(J, 1), Y.mutationRunner(Y)
                        }
                    }(Q, B)
                }), Q.elements.clear(), hU1.delete(Q)
            }
        })
    }

    function fU1(A, Q) {
        return euA({
            kind: "html",
            elements: new Set,
            mutate: Q,
            selector: A
        })
    }

    function te0(A, Q) {
        return euA({
            kind: "position",
            elements: new Set,
            mutate: Q,
            selector: A
        })
    }

    function EzA(A, Q) {
        return euA({
            kind: "class",
            elements: new Set,
            mutate: Q,
            selector: A
        })
    }

    function auA(A, Q, B) {
        return ee0.test(Q) ? Q === "class" || Q === "className" ? EzA(A, function(G) {
            var Z = B(Array.from(G).join(" "));
            G.clear(), Z && Z.split(/\s+/g).filter(Boolean).forEach(function(Y) {
                return G.add(Y)
            })
        }) : euA({
            kind: "attribute",
            attribute: Q,
            elements: new Set,
            mutate: B,
            selector: A
        }) : gU1
    }
    YAQ();
    var WA4 = {
        html: fU1,
        classes: EzA,
        attribute: auA,
        position: te0,
        declarative: function(A) {
            var {
                selector: Q,
                action: B,
                value: G,
                attribute: Z,
                parentSelector: Y,
                insertBeforeSelector: J
            } = A;
            if (Z === "html") {
                if (B === "append") return fU1(Q, function(X) {
                    return X + (G != null ? G : "")
                });
                if (B === "set") return fU1(Q, function() {
                    return G != null ? G : ""
                })
            } else if (Z === "class") {
                if (B === "append") return EzA(Q, function(X) {
                    G && X.add(G)
                });
                if (B === "remove") return EzA(Q, function(X) {
                    G && X.delete(G)
                });
                if (B === "set") return EzA(Q, function(X) {
                    X.clear(), G && X.add(G)
                })
            } else if (Z === "position") {
                if (B === "set" && Y) return te0(Q, function() {
                    return {
                        insertBeforeSelector: J,
                        parentSelector: Y
                    }
                })
            } else {
                if (B === "append") return auA(Q, Z, function(X) {
                    return X !== null ? X + (G != null ? G : "") : G != null ? G : ""
                });
                if (B === "set") return auA(Q, Z, function() {
                    return G != null ? G : ""
                });
                if (B === "remove") return auA(Q, Z, function() {
                    return null
                })
            }
            return gU1
        }
    };
    JAQ.connectGlobalObserver = YAQ, JAQ.default = WA4, JAQ.disconnectGlobalObserver = function() {
        zzA && zzA.disconnect()
    }, JAQ.validAttributeName = ee0
});

