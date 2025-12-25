var KI1 = U((bc5) => {
    var Sz0 = pF(),
        Zh2 = oHA(),
        xc5 = II1(),
        _L = jI(),
        Yh2 = Tz0(),
        yc5 = Pz0(),
        Ld = bc5.elements = {},
        $vA = Object.create(null);
    bc5.createElement = function(A, Q, B) {
        var G = $vA[Q] || kc5;
        return new G(A, Q, B)
    };

    function C2(A) {
        return yc5(A, R9, Ld, $vA)
    }

    function TI(A) {
        return {
            get: function() {
                var Q = this._getattr(A);
                if (Q === null) return "";
                var B = this.doc._resolve(Q);
                return B === null ? Q : B
            },
            set: function(Q) {
                this._setattr(A, Q)
            }
        }
    }

    function WI1(A) {
        return {
            get: function() {
                var Q = this._getattr(A);
                if (Q === null) return null;
                if (Q.toLowerCase() === "use-credentials") return "use-credentials";
                return "anonymous"
            },
            set: function(Q) {
                if (Q === null || Q === void 0) this.removeAttribute(A);
                else this._setattr(A, Q)
            }
        }
    }
    var sHA = {
            type: ["", "no-referrer", "no-referrer-when-downgrade", "same-origin", "origin", "strict-origin", "origin-when-cross-origin", "strict-origin-when-cross-origin", "unsafe-url"],
            missing: ""
        },
        vc5 = {
            A: !0,
            LINK: !0,
            BUTTON: !0,
            INPUT: !0,
            SELECT: !0,
            TEXTAREA: !0,
            COMMAND: !0
        },
        $S = function(A, Q, B) {
            R9.call(this, A, Q, B), this._form = null
        },
        R9 = bc5.HTMLElement = C2({
            superclass: Zh2,
            name: "HTMLElement",
            ctor: function(Q, B, G) {
                Zh2.call(this, Q, B, _L.NAMESPACE.HTML, G)
            },
            props: {
                dangerouslySetInnerHTML: {
                    set: function(A) {
                        this._innerHTML = A
                    }
                },
                innerHTML: {
                    get: function() {
                        return this.serialize()
                    },
                    set: function(A) {
                        var Q = this.ownerDocument.implementation.mozHTMLParser(this.ownerDocument._address, this);
                        Q.parse(A === null ? "" : String(A), !0);
                        var B = this instanceof $vA.template ? this.content : this;
                        while (B.hasChildNodes()) B.removeChild(B.firstChild);
                        B.appendChild(Q._asDocumentFragment())
                    }
                },
                style: {
                    get: function() {
                        if (!this._style) this._style = new xc5(this);
                        return this._style
                    },
                    set: function(A) {
                        if (A === null || A === void 0) A = "";
                        this._setattr("style", String(A))
                    }
                },
                blur: {
                    value: function() {}
                },
                focus: {
                    value: function() {}
                },
                forceSpellCheck: {
                    value: function() {}
                },
                click: {
                    value: function() {
                        if (this._click_in_progress) return;
                        this._click_in_progress = !0;
                        try {
                            if (this._pre_click_activation_steps) this._pre_click_activation_steps();
                            var A = this.ownerDocument.createEvent("MouseEvent");
                            A.initMouseEvent("click", !0, !0, this.ownerDocument.defaultView, 1, 0, 0, 0, 0, !1, !1, !1, !1, 0, null);
                            var Q = this.dispatchEvent(A);
                            if (Q) {
                                if (this._post_click_activation_steps) this._post_click_activation_steps(A)
                            } else if (this._cancelled_activation_steps) this._cancelled_activation_steps()
                        } finally {
                            this._click_in_progress = !1
                        }
                    }
                },
                submit: {
                    value: _L.nyi
                }
            },
            attributes: {
                title: String,
                lang: String,
                dir: {
                    type: ["ltr", "rtl", "auto"],
                    missing: ""
                },
                draggable: {
                    type: ["true", "false"],
                    treatNullAsEmptyString: !0
                },
                spellcheck: {
                    type: ["true", "false"],
                    missing: ""
                },
                enterKeyHint: {
                    type: ["enter", "done", "go", "next", "previous", "search", "send"],
                    missing: ""
                },
                autoCapitalize: {
                    type: ["off", "on", "none", "sentences", "words", "characters"],
                    missing: ""
                },
                autoFocus: Boolean,
                accessKey: String,
                nonce: String,
                hidden: Boolean,
                translate: {
                    type: ["no", "yes"],
                    missing: ""
                },
                tabIndex: {
                    type: "long",
                    default: function() {
                        if (this.tagName in vc5 || this.contentEditable) return 0;
                        else return -1
                    }
                }
            },
            events: ["abort", "canplay", "canplaythrough", "change", "click", "contextmenu", "cuechange", "dblclick", "drag", "dragend", "dragenter", "dragleave", "dragover", "dragstart", "drop", "durationchange", "emptied", "ended", "input", "invalid", "keydown", "keypress", "keyup", "loadeddata", "loadedmetadata", "loadstart", "mousedown", "mousemove", "mouseout", "mouseover", "mouseup", "mousewheel", "pause", "play", "playing", "progress", "ratechange", "readystatechange", "reset", "seeked", "seeking", "select", "show", "stalled", "submit", "suspend", "timeupdate", "volumechange", "waiting", "blur", "error", "focus", "load", "scroll"]
        }),
        kc5 = C2({
            name: "HTMLUnknownElement",
            ctor: function(Q, B, G) {
                R9.call(this, Q, B, G)
            }
        }),
        US = {
            form: {
                get: function() {
                    return this._form
                }
            }
        };
    C2({
        tag: "a",
        name: "HTMLAnchorElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            _post_click_activation_steps: {
                value: function(A) {
                    if (this.href) this.ownerDocument.defaultView.location = this.href
                }
            }
        },
        attributes: {
            href: TI,
            ping: String,
            download: String,
            target: String,
            rel: String,
            media: String,
            hreflang: String,
            type: String,
            referrerPolicy: sHA,
            coords: String,
            charset: String,
            name: String,
            rev: String,
            shape: String
        }
    });
    Yh2._inherit($vA.a.prototype);
    C2({
        tag: "area",
        name: "HTMLAreaElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            alt: String,
            target: String,
            download: String,
            rel: String,
            media: String,
            href: TI,
            hreflang: String,
            type: String,
            shape: String,
            coords: String,
            ping: String,
            referrerPolicy: sHA,
            noHref: Boolean
        }
    });
    Yh2._inherit($vA.area.prototype);
    C2({
        tag: "br",
        name: "HTMLBRElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            clear: String
        }
    });
    C2({
        tag: "base",
        name: "HTMLBaseElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            target: String
        }
    });
    C2({
        tag: "body",
        name: "HTMLBodyElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        events: ["afterprint", "beforeprint", "beforeunload", "blur", "error", "focus", "hashchange", "load", "message", "offline", "online", "pagehide", "pageshow", "popstate", "resize", "scroll", "storage", "unload"],
        attributes: {
            text: {
                type: String,
                treatNullAsEmptyString: !0
            },
            link: {
                type: String,
                treatNullAsEmptyString: !0
            },
            vLink: {
                type: String,
                treatNullAsEmptyString: !0
            },
            aLink: {
                type: String,
                treatNullAsEmptyString: !0
            },
            bgColor: {
                type: String,
                treatNullAsEmptyString: !0
            },
            background: String
        }
    });
    C2({
        tag: "button",
        name: "HTMLButtonElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: US,
        attributes: {
            name: String,
            value: String,
            disabled: Boolean,
            autofocus: Boolean,
            type: {
                type: ["submit", "reset", "button", "menu"],
                missing: "submit"
            },
            formTarget: String,
            formAction: TI,
            formNoValidate: Boolean,
            formMethod: {
                type: ["get", "post", "dialog"],
                invalid: "get",
                missing: ""
            },
            formEnctype: {
                type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
                invalid: "application/x-www-form-urlencoded",
                missing: ""
            }
        }
    });
    C2({
        tag: "dl",
        name: "HTMLDListElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            compact: Boolean
        }
    });
    C2({
        tag: "data",
        name: "HTMLDataElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            value: String
        }
    });
    C2({
        tag: "datalist",
        name: "HTMLDataListElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        }
    });
    C2({
        tag: "details",
        name: "HTMLDetailsElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            open: Boolean
        }
    });
    C2({
        tag: "div",
        name: "HTMLDivElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            align: String
        }
    });
    C2({
        tag: "embed",
        name: "HTMLEmbedElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            src: TI,
            type: String,
            width: String,
            height: String,
            align: String,
            name: String
        }
    });
    C2({
        tag: "fieldset",
        name: "HTMLFieldSetElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: US,
        attributes: {
            disabled: Boolean,
            name: String
        }
    });
    C2({
        tag: "form",
        name: "HTMLFormElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            action: String,
            autocomplete: {
                type: ["on", "off"],
                missing: "on"
            },
            name: String,
            acceptCharset: {
                name: "accept-charset"
            },
            target: String,
            noValidate: Boolean,
            method: {
                type: ["get", "post", "dialog"],
                invalid: "get",
                missing: "get"
            },
            enctype: {
                type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
                invalid: "application/x-www-form-urlencoded",
                missing: "application/x-www-form-urlencoded"
            },
            encoding: {
                name: "enctype",
                type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
                invalid: "application/x-www-form-urlencoded",
                missing: "application/x-www-form-urlencoded"
            }
        }
    });
    C2({
        tag: "hr",
        name: "HTMLHRElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            align: String,
            color: String,
            noShade: Boolean,
            size: String,
            width: String
        }
    });
    C2({
        tag: "head",
        name: "HTMLHeadElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        }
    });
    C2({
        tags: ["h1", "h2", "h3", "h4", "h5", "h6"],
        name: "HTMLHeadingElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            align: String
        }
    });
    C2({
        tag: "html",
        name: "HTMLHtmlElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            xmlns: TI,
            version: String
        }
    });
    C2({
        tag: "iframe",
        name: "HTMLIFrameElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            src: TI,
            srcdoc: String,
            name: String,
            width: String,
            height: String,
            seamless: Boolean,
            allow: Boolean,
            allowFullscreen: Boolean,
            allowUserMedia: Boolean,
            allowPaymentRequest: Boolean,
            referrerPolicy: sHA,
            loading: {
                type: ["eager", "lazy"],
                treatNullAsEmptyString: !0
            },
            align: String,
            scrolling: String,
            frameBorder: String,
            longDesc: TI,
            marginHeight: {
                type: String,
                treatNullAsEmptyString: !0
            },
            marginWidth: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    C2({
        tag: "img",
        name: "HTMLImageElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            alt: String,
            src: TI,
            srcset: String,
            crossOrigin: WI1,
            useMap: String,
            isMap: Boolean,
            sizes: String,
            height: {
                type: "unsigned long",
                default: 0
            },
            width: {
                type: "unsigned long",
                default: 0
            },
            referrerPolicy: sHA,
            loading: {
                type: ["eager", "lazy"],
                missing: ""
            },
            name: String,
            lowsrc: TI,
            align: String,
            hspace: {
                type: "unsigned long",
                default: 0
            },
            vspace: {
                type: "unsigned long",
                default: 0
            },
            longDesc: TI,
            border: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    C2({
        tag: "input",
        name: "HTMLInputElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: {
            form: US.form,
            _post_click_activation_steps: {
                value: function(A) {
                    if (this.type === "checkbox") this.checked = !this.checked;
                    else if (this.type === "radio") {
                        var Q = this.form.getElementsByName(this.name);
                        for (var B = Q.length - 1; B >= 0; B--) {
                            var G = Q[B];
                            G.checked = G === this
                        }
                    }
                }
            }
        },
        attributes: {
            name: String,
            disabled: Boolean,
            autofocus: Boolean,
            accept: String,
            alt: String,
            max: String,
            min: String,
            pattern: String,
            placeholder: String,
            step: String,
            dirName: String,
            defaultValue: {
                name: "value"
            },
            multiple: Boolean,
            required: Boolean,
            readOnly: Boolean,
            checked: Boolean,
            value: String,
            src: TI,
            defaultChecked: {
                name: "checked",
                type: Boolean
            },
            size: {
                type: "unsigned long",
                default: 20,
                min: 1,
                setmin: 1
            },
            width: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: 0
            },
            height: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: 0
            },
            minLength: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: -1
            },
            maxLength: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: -1
            },
            autocomplete: String,
            type: {
                type: ["text", "hidden", "search", "tel", "url", "email", "password", "datetime", "date", "month", "week", "time", "datetime-local", "number", "range", "color", "checkbox", "radio", "file", "submit", "image", "reset", "button"],
                missing: "text"
            },
            formTarget: String,
            formNoValidate: Boolean,
            formMethod: {
                type: ["get", "post"],
                invalid: "get",
                missing: ""
            },
            formEnctype: {
                type: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"],
                invalid: "application/x-www-form-urlencoded",
                missing: ""
            },
            inputMode: {
                type: ["verbatim", "latin", "latin-name", "latin-prose", "full-width-latin", "kana", "kana-name", "katakana", "numeric", "tel", "email", "url"],
                missing: ""
            },
            align: String,
            useMap: String
        }
    });
    C2({
        tag: "keygen",
        name: "HTMLKeygenElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: US,
        attributes: {
            name: String,
            disabled: Boolean,
            autofocus: Boolean,
            challenge: String,
            keytype: {
                type: ["rsa"],
                missing: ""
            }
        }
    });
    C2({
        tag: "li",
        name: "HTMLLIElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            value: {
                type: "long",
                default: 0
            },
            type: String
        }
    });
    C2({
        tag: "label",
        name: "HTMLLabelElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: US,
        attributes: {
            htmlFor: {
                name: "for",
                type: String
            }
        }
    });
    C2({
        tag: "legend",
        name: "HTMLLegendElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            align: String
        }
    });
    C2({
        tag: "link",
        name: "HTMLLinkElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            href: TI,
            rel: String,
            media: String,
            hreflang: String,
            type: String,
            crossOrigin: WI1,
            nonce: String,
            integrity: String,
            referrerPolicy: sHA,
            imageSizes: String,
            imageSrcset: String,
            charset: String,
            rev: String,
            target: String
        }
    });
    C2({
        tag: "map",
        name: "HTMLMapElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            name: String
        }
    });
    C2({
        tag: "menu",
        name: "HTMLMenuElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            type: {
                type: ["context", "popup", "toolbar"],
                missing: "toolbar"
            },
            label: String,
            compact: Boolean
        }
    });
    C2({
        tag: "meta",
        name: "HTMLMetaElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            name: String,
            content: String,
            httpEquiv: {
                name: "http-equiv",
                type: String
            },
            scheme: String
        }
    });
    C2({
        tag: "meter",
        name: "HTMLMeterElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: US
    });
    C2({
        tags: ["ins", "del"],
        name: "HTMLModElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            cite: TI,
            dateTime: String
        }
    });
    C2({
        tag: "ol",
        name: "HTMLOListElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            _numitems: {
                get: function() {
                    var A = 0;
                    return this.childNodes.forEach(function(Q) {
                        if (Q.nodeType === Sz0.ELEMENT_NODE && Q.tagName === "LI") A++
                    }), A
                }
            }
        },
        attributes: {
            type: String,
            reversed: Boolean,
            start: {
                type: "long",
                default: function() {
                    if (this.reversed) return this._numitems;
                    else return 1
                }
            },
            compact: Boolean
        }
    });
    C2({
        tag: "object",
        name: "HTMLObjectElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: US,
        attributes: {
            data: TI,
            type: String,
            name: String,
            useMap: String,
            typeMustMatch: Boolean,
            width: String,
            height: String,
            align: String,
            archive: String,
            code: String,
            declare: Boolean,
            hspace: {
                type: "unsigned long",
                default: 0
            },
            standby: String,
            vspace: {
                type: "unsigned long",
                default: 0
            },
            codeBase: TI,
            codeType: String,
            border: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    C2({
        tag: "optgroup",
        name: "HTMLOptGroupElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            disabled: Boolean,
            label: String
        }
    });
    C2({
        tag: "option",
        name: "HTMLOptionElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            form: {
                get: function() {
                    var A = this.parentNode;
                    while (A && A.nodeType === Sz0.ELEMENT_NODE) {
                        if (A.localName === "select") return A.form;
                        A = A.parentNode
                    }
                }
            },
            value: {
                get: function() {
                    return this._getattr("value") || this.text
                },
                set: function(A) {
                    this._setattr("value", A)
                }
            },
            text: {
                get: function() {
                    return this.textContent.replace(/[ \t\n\f\r]+/g, " ").trim()
                },
                set: function(A) {
                    this.textContent = A
                }
            }
        },
        attributes: {
            disabled: Boolean,
            defaultSelected: {
                name: "selected",
                type: Boolean
            },
            label: String
        }
    });
    C2({
        tag: "output",
        name: "HTMLOutputElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: US,
        attributes: {
            name: String
        }
    });
    C2({
        tag: "p",
        name: "HTMLParagraphElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            align: String
        }
    });
    C2({
        tag: "param",
        name: "HTMLParamElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            name: String,
            value: String,
            type: String,
            valueType: String
        }
    });
    C2({
        tags: ["pre", "listing", "xmp"],
        name: "HTMLPreElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            width: {
                type: "long",
                default: 0
            }
        }
    });
    C2({
        tag: "progress",
        name: "HTMLProgressElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: US,
        attributes: {
            max: {
                type: Number,
                float: !0,
                default: 1,
                min: 0
            }
        }
    });
    C2({
        tags: ["q", "blockquote"],
        name: "HTMLQuoteElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            cite: TI
        }
    });
    C2({
        tag: "script",
        name: "HTMLScriptElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            text: {
                get: function() {
                    var A = "";
                    for (var Q = 0, B = this.childNodes.length; Q < B; Q++) {
                        var G = this.childNodes[Q];
                        if (G.nodeType === Sz0.TEXT_NODE) A += G._data
                    }
                    return A
                },
                set: function(A) {
                    if (this.removeChildren(), A !== null && A !== "") this.appendChild(this.ownerDocument.createTextNode(A))
                }
            }
        },
        attributes: {
            src: TI,
            type: String,
            charset: String,
            referrerPolicy: sHA,
            defer: Boolean,
            async: Boolean,
            nomodule: Boolean,
            crossOrigin: WI1,
            nonce: String,
            integrity: String
        }
    });
    C2({
        tag: "select",
        name: "HTMLSelectElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: {
            form: US.form,
            options: {
                get: function() {
                    return this.getElementsByTagName("option")
                }
            }
        },
        attributes: {
            autocomplete: String,
            name: String,
            disabled: Boolean,
            autofocus: Boolean,
            multiple: Boolean,
            required: Boolean,
            size: {
                type: "unsigned long",
                default: 0
            }
        }
    });
    C2({
        tag: "span",
        name: "HTMLSpanElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        }
    });
    C2({
        tag: "style",
        name: "HTMLStyleElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            media: String,
            type: String,
            scoped: Boolean
        }
    });
    C2({
        tag: "caption",
        name: "HTMLTableCaptionElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            align: String
        }
    });
    C2({
        name: "HTMLTableCellElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            colSpan: {
                type: "unsigned long",
                default: 1
            },
            rowSpan: {
                type: "unsigned long",
                default: 1
            },
            scope: {
                type: ["row", "col", "rowgroup", "colgroup"],
                missing: ""
            },
            abbr: String,
            align: String,
            axis: String,
            height: String,
            width: String,
            ch: {
                name: "char",
                type: String
            },
            chOff: {
                name: "charoff",
                type: String
            },
            noWrap: Boolean,
            vAlign: String,
            bgColor: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    C2({
        tags: ["col", "colgroup"],
        name: "HTMLTableColElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            span: {
                type: "limited unsigned long with fallback",
                default: 1,
                min: 1
            },
            align: String,
            ch: {
                name: "char",
                type: String
            },
            chOff: {
                name: "charoff",
                type: String
            },
            vAlign: String,
            width: String
        }
    });
    C2({
        tag: "table",
        name: "HTMLTableElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            rows: {
                get: function() {
                    return this.getElementsByTagName("tr")
                }
            }
        },
        attributes: {
            align: String,
            border: String,
            frame: String,
            rules: String,
            summary: String,
            width: String,
            bgColor: {
                type: String,
                treatNullAsEmptyString: !0
            },
            cellPadding: {
                type: String,
                treatNullAsEmptyString: !0
            },
            cellSpacing: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    C2({
        tag: "template",
        name: "HTMLTemplateElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G), this._contentFragment = Q._templateDoc.createDocumentFragment()
        },
        props: {
            content: {
                get: function() {
                    return this._contentFragment
                }
            },
            serialize: {
                value: function() {
                    return this.content.serialize()
                }
            }
        }
    });
    C2({
        tag: "tr",
        name: "HTMLTableRowElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            cells: {
                get: function() {
                    return this.querySelectorAll("td,th")
                }
            }
        },
        attributes: {
            align: String,
            ch: {
                name: "char",
                type: String
            },
            chOff: {
                name: "charoff",
                type: String
            },
            vAlign: String,
            bgColor: {
                type: String,
                treatNullAsEmptyString: !0
            }
        }
    });
    C2({
        tags: ["thead", "tfoot", "tbody"],
        name: "HTMLTableSectionElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            rows: {
                get: function() {
                    return this.getElementsByTagName("tr")
                }
            }
        },
        attributes: {
            align: String,
            ch: {
                name: "char",
                type: String
            },
            chOff: {
                name: "charoff",
                type: String
            },
            vAlign: String
        }
    });
    C2({
        tag: "textarea",
        name: "HTMLTextAreaElement",
        ctor: function(Q, B, G) {
            $S.call(this, Q, B, G)
        },
        props: {
            form: US.form,
            type: {
                get: function() {
                    return "textarea"
                }
            },
            defaultValue: {
                get: function() {
                    return this.textContent
                },
                set: function(A) {
                    this.textContent = A
                }
            },
            value: {
                get: function() {
                    return this.defaultValue
                },
                set: function(A) {
                    this.defaultValue = A
                }
            },
            textLength: {
                get: function() {
                    return this.value.length
                }
            }
        },
        attributes: {
            autocomplete: String,
            name: String,
            disabled: Boolean,
            autofocus: Boolean,
            placeholder: String,
            wrap: String,
            dirName: String,
            required: Boolean,
            readOnly: Boolean,
            rows: {
                type: "limited unsigned long with fallback",
                default: 2
            },
            cols: {
                type: "limited unsigned long with fallback",
                default: 20
            },
            maxLength: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: -1
            },
            minLength: {
                type: "unsigned long",
                min: 0,
                setmin: 0,
                default: -1
            },
            inputMode: {
                type: ["verbatim", "latin", "latin-name", "latin-prose", "full-width-latin", "kana", "kana-name", "katakana", "numeric", "tel", "email", "url"],
                missing: ""
            }
        }
    });
    C2({
        tag: "time",
        name: "HTMLTimeElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            dateTime: String,
            pubDate: Boolean
        }
    });
    C2({
        tag: "title",
        name: "HTMLTitleElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            text: {
                get: function() {
                    return this.textContent
                }
            }
        }
    });
    C2({
        tag: "ul",
        name: "HTMLUListElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            type: String,
            compact: Boolean
        }
    });
    C2({
        name: "HTMLMediaElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            src: TI,
            crossOrigin: WI1,
            preload: {
                type: ["metadata", "none", "auto", {
                    value: "",
                    alias: "auto"
                }],
                missing: "auto"
            },
            loop: Boolean,
            autoplay: Boolean,
            mediaGroup: String,
            controls: Boolean,
            defaultMuted: {
                name: "muted",
                type: Boolean
            }
        }
    });
    C2({
        name: "HTMLAudioElement",
        tag: "audio",
        superclass: Ld.HTMLMediaElement,
        ctor: function(Q, B, G) {
            Ld.HTMLMediaElement.call(this, Q, B, G)
        }
    });
    C2({
        name: "HTMLVideoElement",
        tag: "video",
        superclass: Ld.HTMLMediaElement,
        ctor: function(Q, B, G) {
            Ld.HTMLMediaElement.call(this, Q, B, G)
        },
        attributes: {
            poster: TI,
            width: {
                type: "unsigned long",
                min: 0,
                default: 0
            },
            height: {
                type: "unsigned long",
                min: 0,
                default: 0
            }
        }
    });
    C2({
        tag: "td",
        name: "HTMLTableDataCellElement",
        superclass: Ld.HTMLTableCellElement,
        ctor: function(Q, B, G) {
            Ld.HTMLTableCellElement.call(this, Q, B, G)
        }
    });
    C2({
        tag: "th",
        name: "HTMLTableHeaderCellElement",
        superclass: Ld.HTMLTableCellElement,
        ctor: function(Q, B, G) {
            Ld.HTMLTableCellElement.call(this, Q, B, G)
        }
    });
    C2({
        tag: "frameset",
        name: "HTMLFrameSetElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        }
    });
    C2({
        tag: "frame",
        name: "HTMLFrameElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        }
    });
    C2({
        tag: "canvas",
        name: "HTMLCanvasElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            getContext: {
                value: _L.nyi
            },
            probablySupportsContext: {
                value: _L.nyi
            },
            setContext: {
                value: _L.nyi
            },
            transferControlToProxy: {
                value: _L.nyi
            },
            toDataURL: {
                value: _L.nyi
            },
            toBlob: {
                value: _L.nyi
            }
        },
        attributes: {
            width: {
                type: "unsigned long",
                default: 300
            },
            height: {
                type: "unsigned long",
                default: 150
            }
        }
    });
    C2({
        tag: "dialog",
        name: "HTMLDialogElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            show: {
                value: _L.nyi
            },
            showModal: {
                value: _L.nyi
            },
            close: {
                value: _L.nyi
            }
        },
        attributes: {
            open: Boolean,
            returnValue: String
        }
    });
    C2({
        tag: "menuitem",
        name: "HTMLMenuItemElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        props: {
            _label: {
                get: function() {
                    var A = this._getattr("label");
                    if (A !== null && A !== "") return A;
                    return A = this.textContent, A.replace(/[ \t\n\f\r]+/g, " ").trim()
                }
            },
            label: {
                get: function() {
                    var A = this._getattr("label");
                    if (A !== null) return A;
                    return this._label
                },
                set: function(A) {
                    this._setattr("label", A)
                }
            }
        },
        attributes: {
            type: {
                type: ["command", "checkbox", "radio"],
                missing: "command"
            },
            icon: TI,
            disabled: Boolean,
            checked: Boolean,
            radiogroup: String,
            default: Boolean
        }
    });
    C2({
        tag: "source",
        name: "HTMLSourceElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            srcset: String,
            sizes: String,
            media: String,
            src: TI,
            type: String,
            width: String,
            height: String
        }
    });
    C2({
        tag: "track",
        name: "HTMLTrackElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            src: TI,
            srclang: String,
            label: String,
            default: Boolean,
            kind: {
                type: ["subtitles", "captions", "descriptions", "chapters", "metadata"],
                missing: "subtitles",
                invalid: "metadata"
            }
        },
        props: {
            NONE: {
                get: function() {
                    return 0
                }
            },
            LOADING: {
                get: function() {
                    return 1
                }
            },
            LOADED: {
                get: function() {
                    return 2
                }
            },
            ERROR: {
                get: function() {
                    return 3
                }
            },
            readyState: {
                get: _L.nyi
            },
            track: {
                get: _L.nyi
            }
        }
    });
    C2({
        tag: "font",
        name: "HTMLFontElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            color: {
                type: String,
                treatNullAsEmptyString: !0
            },
            face: {
                type: String
            },
            size: {
                type: String
            }
        }
    });
    C2({
        tag: "dir",
        name: "HTMLDirectoryElement",
        ctor: function(Q, B, G) {
            R9.call(this, Q, B, G)
        },
        attributes: {
            compact: Boolean
        }
    });
    C2({
        tags: ["abbr", "address", "article", "aside", "b", "bdi", "bdo", "cite", "content", "code", "dd", "dfn", "dt", "em", "figcaption", "figure", "footer", "header", "hgroup", "i", "kbd", "main", "mark", "nav", "noscript", "rb", "rp", "rt", "rtc", "ruby", "s", "samp", "section", "small", "strong", "sub", "summary", "sup", "u", "var", "wbr", "acronym", "basefont", "big", "center", "nobr", "noembed", "noframes", "plaintext", "strike", "tt"]
    })
});
