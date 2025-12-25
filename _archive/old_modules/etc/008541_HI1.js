var HI1 = U((DlZ, wh2) => {
    wh2.exports = wvA;
    var jz = pF(),
        pc5 = a9A(),
        zh2 = rX1(),
        pr = oHA(),
        cc5 = Dz0(),
        lc5 = Ez0(),
        UvA = dHA(),
        ic5 = Cz0(),
        nc5 = Uz0(),
        ac5 = qvA(),
        oc5 = yf2(),
        rc5 = gf2(),
        Vh2 = zvA(),
        Hh2 = XI1(),
        Dh2 = QI1(),
        sc5 = jz0(),
        VI1 = sX1(),
        kz0 = KI1(),
        tc5 = vz0(),
        m7 = jI(),
        tHA = Kh2(),
        ADA = m7.NAMESPACE,
        bz0 = nX1().isApiWritable;

    function wvA(A, Q) {
        zh2.call(this), this.nodeType = jz.DOCUMENT_NODE, this.isHTML = A, this._address = Q || "about:blank", this.readyState = "loading", this.implementation = new ac5(this), this.ownerDocument = null, this._contentType = A ? "text/html" : "application/xml", this.doctype = null, this.documentElement = null, this._templateDocCache = null, this._nodeIterators = null, this._nid = 1, this._nextnid = 2, this._nodes = [null, this], this.byId = Object.create(null), this.modclock = 0
    }
    var ec5 = {
            event: "Event",
            customevent: "CustomEvent",
            uievent: "UIEvent",
            mouseevent: "MouseEvent"
        },
        Al5 = {
            events: "event",
            htmlevents: "event",
            mouseevents: "mouseevent",
            mutationevents: "mutationevent",
            uievents: "uievent"
        },
        eHA = function(A, Q, B) {
            return {
                get: function() {
                    var G = A.call(this);
                    if (G) return G[Q];
                    return B
                },
                set: function(G) {
                    var Z = A.call(this);
                    if (Z) Z[Q] = G
                }
            }
        };

    function Fh2(A, Q) {
        var B, G, Z;
        if (A === "") A = null;
        if (!VI1.isValidQName(Q)) m7.InvalidCharacterError();
        if (B = null, G = Q, Z = Q.indexOf(":"), Z >= 0) B = Q.substring(0, Z), G = Q.substring(Z + 1);
        if (B !== null && A === null) m7.NamespaceError();
        if (B === "xml" && A !== ADA.XML) m7.NamespaceError();
        if ((B === "xmlns" || Q === "xmlns") && A !== ADA.XMLNS) m7.NamespaceError();
        if (A === ADA.XMLNS && !(B === "xmlns" || Q === "xmlns")) m7.NamespaceError();
        return {
            namespace: A,
            prefix: B,
            localName: G
        }
    }
    wvA.prototype = Object.create(zh2.prototype, {
        _setMutationHandler: {
            value: function(A) {
                this.mutationHandler = A
            }
        },
        _dispatchRendererEvent: {
            value: function(A, Q, B) {
                var G = this._nodes[A];
                if (!G) return;
                G._dispatchEvent(new UvA(Q, B), !0)
            }
        },
        nodeName: {
            value: "#document"
        },
        nodeValue: {
            get: function() {
                return null
            },
            set: function() {}
        },
        documentURI: {
            get: function() {
                return this._address
            },
            set: m7.nyi
        },
        compatMode: {
            get: function() {
                return this._quirks ? "BackCompat" : "CSS1Compat"
            }
        },
        createTextNode: {
            value: function(A) {
                return new cc5(this, String(A))
            }
        },
        createComment: {
            value: function(A) {
                return new lc5(this, A)
            }
        },
        createDocumentFragment: {
            value: function() {
                return new ic5(this)
            }
        },
        createProcessingInstruction: {
            value: function(A, Q) {
                if (!VI1.isValidName(A) || Q.indexOf("?>") !== -1) m7.InvalidCharacterError();
                return new nc5(this, A, Q)
            }
        },
        createAttribute: {
            value: function(A) {
                if (A = String(A), !VI1.isValidName(A)) m7.InvalidCharacterError();
                if (this.isHTML) A = m7.toASCIILowerCase(A);
                return new pr._Attr(null, A, null, null, "")
            }
        },
        createAttributeNS: {
            value: function(A, Q) {
                A = A === null || A === void 0 || A === "" ? null : String(A), Q = String(Q);
                var B = Fh2(A, Q);
                return new pr._Attr(null, B.localName, B.prefix, B.namespace, "")
            }
        },
        createElement: {
            value: function(A) {
                if (A = String(A), !VI1.isValidName(A)) m7.InvalidCharacterError();
                if (this.isHTML) {
                    if (/[A-Z]/.test(A)) A = m7.toASCIILowerCase(A);
                    return kz0.createElement(this, A, null)
                } else if (this.contentType === "application/xhtml+xml") return kz0.createElement(this, A, null);
                else return new pr(this, A, null, null)
            },
            writable: bz0
        },
        createElementNS: {
            value: function(A, Q) {
                A = A === null || A === void 0 || A === "" ? null : String(A), Q = String(Q);
                var B = Fh2(A, Q);
                return this._createElementNS(B.localName, B.namespace, B.prefix)
            },
            writable: bz0
        },
        _createElementNS: {
            value: function(A, Q, B) {
                if (Q === ADA.HTML) return kz0.createElement(this, A, B);
                else if (Q === ADA.SVG) return tc5.createElement(this, A, B);
                return new pr(this, A, Q, B)
            }
        },
        createEvent: {
            value: function(Q) {
                Q = Q.toLowerCase();
                var B = Al5[Q] || Q,
                    G = sc5[ec5[B]];
                if (G) {
                    var Z = new G;
                    return Z._initialized = !1, Z
                } else m7.NotSupportedError()
            }
        },
        createTreeWalker: {
            value: function(A, Q, B) {
                if (!A) throw TypeError("root argument is required");
                if (!(A instanceof jz)) throw TypeError("root not a node");
                return Q = Q === void 0 ? Vh2.SHOW_ALL : +Q, B = B === void 0 ? null : B, new oc5(A, Q, B)
            }
        },
        createNodeIterator: {
            value: function(A, Q, B) {
                if (!A) throw TypeError("root argument is required");
                if (!(A instanceof jz)) throw TypeError("root not a node");
                return Q = Q === void 0 ? Vh2.SHOW_ALL : +Q, B = B === void 0 ? null : B, new rc5(A, Q, B)
            }
        },
        _attachNodeIterator: {
            value: function(A) {
                if (!this._nodeIterators) this._nodeIterators = [];
                this._nodeIterators.push(A)
            }
        },
        _detachNodeIterator: {
            value: function(A) {
                var Q = this._nodeIterators.indexOf(A);
                this._nodeIterators.splice(Q, 1)
            }
        },
        _preremoveNodeIterators: {
            value: function(A) {
                if (this._nodeIterators) this._nodeIterators.forEach(function(Q) {
                    Q._preremove(A)
                })
            }
        },
        _updateDocTypeElement: {
            value: function() {
                this.doctype = this.documentElement = null;
                for (var Q = this.firstChild; Q !== null; Q = Q.nextSibling)
                    if (Q.nodeType === jz.DOCUMENT_TYPE_NODE) this.doctype = Q;
                    else if (Q.nodeType === jz.ELEMENT_NODE) this.documentElement = Q
            }
        },
        insertBefore: {
            value: function(Q, B) {
                return jz.prototype.insertBefore.call(this, Q, B), this._updateDocTypeElement(), Q
            }
        },
        replaceChild: {
            value: function(Q, B) {
                return jz.prototype.replaceChild.call(this, Q, B), this._updateDocTypeElement(), B
            }
        },
        removeChild: {
            value: function(Q) {
                return jz.prototype.removeChild.call(this, Q), this._updateDocTypeElement(), Q
            }
        },
        getElementById: {
            value: function(A) {
                var Q = this.byId[A];
                if (!Q) return null;
                if (Q instanceof Od) return Q.getFirst();
                return Q
            }
        },
        _hasMultipleElementsWithId: {
            value: function(A) {
                return this.byId[A] instanceof Od
            }
        },
        getElementsByName: {
            value: pr.prototype.getElementsByName
        },
        getElementsByTagName: {
            value: pr.prototype.getElementsByTagName
        },
        getElementsByTagNameNS: {
            value: pr.prototype.getElementsByTagNameNS
        },
        getElementsByClassName: {
            value: pr.prototype.getElementsByClassName
        },
        adoptNode: {
            value: function(Q) {
                if (Q.nodeType === jz.DOCUMENT_NODE) m7.NotSupportedError();
                if (Q.nodeType === jz.ATTRIBUTE_NODE) return Q;
                if (Q.parentNode) Q.parentNode.removeChild(Q);
                if (Q.ownerDocument !== this) Uh2(Q, this);
                return Q
            }
        },
        importNode: {
            value: function(Q, B) {
                return this.adoptNode(Q.cloneNode(B))
            },
            writable: bz0
        },
        origin: {
            get: function() {
                return null
            }
        },
        characterSet: {
            get: function() {
                return "UTF-8"
            }
        },
        contentType: {
            get: function() {
                return this._contentType
            }
        },
        URL: {
            get: function() {
                return this._address
            }
        },
        domain: {
            get: m7.nyi,
            set: m7.nyi
        },
        referrer: {
            get: m7.nyi
        },
        cookie: {
            get: m7.nyi,
            set: m7.nyi
        },
        lastModified: {
            get: m7.nyi
        },
        location: {
            get: function() {
                return this.defaultView ? this.defaultView.location : null
            },
            set: m7.nyi
        },
        _titleElement: {
            get: function() {
                return this.getElementsByTagName("title").item(0) || null
            }
        },
        title: {
            get: function() {
                var A = this._titleElement,
                    Q = A ? A.textContent : "";
                return Q.replace(/[ \t\n\r\f]+/g, " ").replace(/(^ )|( $)/g, "")
            },
            set: function(A) {
                var Q = this._titleElement,
                    B = this.head;
                if (!Q && !B) return;
                if (!Q) Q = this.createElement("title"), B.appendChild(Q);
                Q.textContent = A
            }
        },
        dir: eHA(function() {
            var A = this.documentElement;
            if (A && A.tagName === "HTML") return A
        }, "dir", ""),
        fgColor: eHA(function() {
            return this.body
        }, "text", ""),
        linkColor: eHA(function() {
            return this.body
        }, "link", ""),
        vlinkColor: eHA(function() {
            return this.body
        }, "vLink", ""),
        alinkColor: eHA(function() {
            return this.body
        }, "aLink", ""),
        bgColor: eHA(function() {
            return this.body
        }, "bgColor", ""),
        charset: {
            get: function() {
                return this.characterSet
            }
        },
        inputEncoding: {
            get: function() {
                return this.characterSet
            }
        },
        scrollingElement: {
            get: function() {
                return this._quirks ? this.body : this.documentElement
            }
        },
        body: {
            get: function() {
                return Eh2(this.documentElement, "body")
            },
            set: m7.nyi
        },
        head: {
            get: function() {
                return Eh2(this.documentElement, "head")
            }
        },
        images: {
            get: m7.nyi
        },
        embeds: {
            get: m7.nyi
        },
        plugins: {
            get: m7.nyi
        },
        links: {
            get: m7.nyi
        },
        forms: {
            get: m7.nyi
        },
        scripts: {
            get: m7.nyi
        },
        applets: {
            get: function() {
                return []
            }
        },
        activeElement: {
            get: function() {
                return null
            }
        },
        innerHTML: {
            get: function() {
                return this.serialize()
            },
            set: m7.nyi
        },
        outerHTML: {
            get: function() {
                return this.serialize()
            },
            set: m7.nyi
        },
        write: {
            value: function(A) {
                if (!this.isHTML) m7.InvalidStateError();
                if (!this._parser) return;
                if (!this._parser);
                var Q = arguments.join("");
                this._parser.parse(Q)
            }
        },
        writeln: {
            value: function(Q) {
                this.write(Array.prototype.join.call(arguments, "") + `
`)
            }
        },
        open: {
            value: function() {
                this.documentElement = null
            }
        },
        close: {
            value: function() {
                if (this.readyState = "interactive", this._dispatchEvent(new UvA("readystatechange"), !0), this._dispatchEvent(new UvA("DOMContentLoaded"), !0), this.readyState = "complete", this._dispatchEvent(new UvA("readystatechange"), !0), this.defaultView) this.defaultView._dispatchEvent(new UvA("load"), !0)
            }
        },
        clone: {
            value: function() {
                var Q = new wvA(this.isHTML, this._address);
                return Q._quirks = this._quirks, Q._contentType = this._contentType, Q
            }
        },
        cloneNode: {
            value: function(Q) {
                var B = jz.prototype.cloneNode.call(this, !1);
                if (Q)
                    for (var G = this.firstChild; G !== null; G = G.nextSibling) B._appendChild(B.importNode(G, !0));
                return B._updateDocTypeElement(), B
            }
        },
        isEqual: {
            value: function(Q) {
                return !0
            }
        },
        mutateValue: {
            value: function(A) {
                if (this.mutationHandler) this.mutationHandler({
                    type: tHA.VALUE,
                    target: A,
                    data: A.data
                })
            }
        },
        mutateAttr: {
            value: function(A, Q) {
                if (this.mutationHandler) this.mutationHandler({
                    type: tHA.ATTR,
                    target: A.ownerElement,
                    attr: A
                })
            }
        },
        mutateRemoveAttr: {
            value: function(A) {
                if (this.mutationHandler) this.mutationHandler({
                    type: tHA.REMOVE_ATTR,
                    target: A.ownerElement,
                    attr: A
                })
            }
        },
        mutateRemove: {
            value: function(A) {
                if (this.mutationHandler) this.mutationHandler({
                    type: tHA.REMOVE,
                    target: A.parentNode,
                    node: A
                });
                $h2(A)
            }
        },
        mutateInsert: {
            value: function(A) {
                if (Ch2(A), this.mutationHandler) this.mutationHandler({
                    type: tHA.INSERT,
                    target: A.parentNode,
                    node: A
                })
            }
        },
        mutateMove: {
            value: function(A) {
                if (this.mutationHandler) this.mutationHandler({
                    type: tHA.MOVE,
                    target: A
                })
            }
        },
        addId: {
            value: function(Q, B) {
                var G = this.byId[Q];
                if (!G) this.byId[Q] = B;
                else {
                    if (!(G instanceof Od)) G = new Od(G), this.byId[Q] = G;
                    G.add(B)
                }
            }
        },
        delId: {
            value: function(Q, B) {
                var G = this.byId[Q];
                if (m7.assert(G), G instanceof Od) {
                    if (G.del(B), G.length === 1) this.byId[Q] = G.downgrade()
                } else this.byId[Q] = void 0
            }
        },
        _resolve: {
            value: function(A) {
                return new Hh2(this._documentBaseURL).resolve(A)
            }
        },
        _documentBaseURL: {
            get: function() {
                var A = this._address;
                if (A === "about:blank") A = "/";
                var Q = this.querySelector("base[href]");
                if (Q) return new Hh2(A).resolve(Q.getAttribute("href"));
                return A
            }
        },
        _templateDoc: {
            get: function() {
                if (!this._templateDocCache) {
                    var A = new wvA(this.isHTML, this._address);
                    this._templateDocCache = A._templateDocCache = A
                }
                return this._templateDocCache
            }
        },
        querySelector: {
            value: function(A) {
                return Dh2(A, this)[0]
            }
        },
        querySelectorAll: {
            value: function(A) {
                var Q = Dh2(A, this);
                return Q.item ? Q : new pc5(Q)
            }
        }
    });
    var Ql5 = ["abort", "canplay", "canplaythrough", "change", "click", "contextmenu", "cuechange", "dblclick", "drag", "dragend", "dragenter", "dragleave", "dragover", "dragstart", "drop", "durationchange", "emptied", "ended", "input", "invalid", "keydown", "keypress", "keyup", "loadeddata", "loadedmetadata", "loadstart", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "mousewheel", "pause", "play", "playing", "progress", "ratechange", "readystatechange", "reset", "seeked", "seeking", "select", "show", "stalled", "submit", "suspend", "timeupdate", "volumechange", "waiting", "blur", "error", "focus", "load", "scroll"];
    Ql5.forEach(function(A) {
        Object.defineProperty(wvA.prototype, "on" + A, {
            get: function() {
                return this._getEventHandler(A)
            },
            set: function(Q) {
                this._setEventHandler(A, Q)
            }
        })
    });

    function Eh2(A, Q) {
        if (A && A.isHTML) {
            for (var B = A.firstChild; B !== null; B = B.nextSibling)
                if (B.nodeType === jz.ELEMENT_NODE && B.localName === Q && B.namespaceURI === ADA.HTML) return B
        }
        return null
    }

    function Bl5(A) {
        if (A._nid = A.ownerDocument._nextnid++, A.ownerDocument._nodes[A._nid] = A, A.nodeType === jz.ELEMENT_NODE) {
            var Q = A.getAttribute("id");
            if (Q) A.ownerDocument.addId(Q, A);
            if (A._roothook) A._roothook()
        }
    }

    function Gl5(A) {
        if (A.nodeType === jz.ELEMENT_NODE) {
            var Q = A.getAttribute("id");
            if (Q) A.ownerDocument.delId(Q, A)
        }
        A.ownerDocument._nodes[A._nid] = void 0, A._nid = void 0
    }

    function Ch2(A) {
        if (Bl5(A), A.nodeType === jz.ELEMENT_NODE)
            for (var Q = A.firstChild; Q !== null; Q = Q.nextSibling) Ch2(Q)
    }

    function $h2(A) {
        Gl5(A);
        for (var Q = A.firstChild; Q !== null; Q = Q.nextSibling) $h2(Q)
    }

    function Uh2(A, Q) {
        if (A.ownerDocument = Q, A._lastModTime = void 0, Object.prototype.hasOwnProperty.call(A, "_tagName")) A._tagName = void 0;
        for (var B = A.firstChild; B !== null; B = B.nextSibling) Uh2(B, Q)
    }

    function Od(A) {
        this.nodes = Object.create(null), this.nodes[A._nid] = A, this.length = 1, this.firstNode = void 0
    }
    Od.prototype.add = function(A) {
        if (!this.nodes[A._nid]) this.nodes[A._nid] = A, this.length++, this.firstNode = void 0
    };
    Od.prototype.del = function(A) {
        if (this.nodes[A._nid]) delete this.nodes[A._nid], this.length--, this.firstNode = void 0
    };
    Od.prototype.getFirst = function() {
        if (!this.firstNode) {
            var A;
            for (A in this.nodes)
                if (this.firstNode === void 0 || this.firstNode.compareDocumentPosition(this.nodes[A]) & jz.DOCUMENT_POSITION_PRECEDING) this.firstNode = this.nodes[A]
        }
        return this.firstNode
    };
    Od.prototype.downgrade = function() {
        if (this.length === 1) {
            var A;
            for (A in this.nodes) return this.nodes[A]
        }
        return this
    }
});
