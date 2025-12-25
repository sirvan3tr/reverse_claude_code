var y50 = U((gt3) => {
    var qt3 = I31().FilterCSS,
        Nt3 = I31().getDefaultWhiteList,
        V31 = W31();

    function F02() {
        return {
            a: ["target", "href", "title"],
            abbr: ["title"],
            address: [],
            area: ["shape", "coords", "href", "alt"],
            article: [],
            aside: [],
            audio: ["autoplay", "controls", "crossorigin", "loop", "muted", "preload", "src"],
            b: [],
            bdi: ["dir"],
            bdo: ["dir"],
            big: [],
            blockquote: ["cite"],
            br: [],
            caption: [],
            center: [],
            cite: [],
            code: [],
            col: ["align", "valign", "span", "width"],
            colgroup: ["align", "valign", "span", "width"],
            dd: [],
            del: ["datetime"],
            details: ["open"],
            div: [],
            dl: [],
            dt: [],
            em: [],
            figcaption: [],
            figure: [],
            font: ["color", "size", "face"],
            footer: [],
            h1: [],
            h2: [],
            h3: [],
            h4: [],
            h5: [],
            h6: [],
            header: [],
            hr: [],
            i: [],
            img: ["src", "alt", "title", "width", "height", "loading"],
            ins: ["datetime"],
            kbd: [],
            li: [],
            mark: [],
            nav: [],
            ol: [],
            p: [],
            pre: [],
            s: [],
            section: [],
            small: [],
            span: [],
            sub: [],
            summary: [],
            sup: [],
            strong: [],
            strike: [],
            table: ["width", "border", "align", "valign"],
            tbody: ["align", "valign"],
            td: ["width", "rowspan", "colspan", "align", "valign"],
            tfoot: ["align", "valign"],
            th: ["width", "rowspan", "colspan", "align", "valign"],
            thead: ["align", "valign"],
            tr: ["rowspan", "align", "valign"],
            tt: [],
            u: [],
            ul: [],
            video: ["autoplay", "controls", "crossorigin", "loop", "muted", "playsinline", "poster", "preload", "src", "height", "width"]
        }
    }
    var E02 = new qt3;

    function Lt3(A, Q, B) {}

    function Ot3(A, Q, B) {}

    function Mt3(A, Q, B) {}

    function Rt3(A, Q, B) {}

    function z02(A) {
        return A.replace(jt3, "&lt;").replace(Tt3, "&gt;")
    }

    function _t3(A, Q, B, G) {
        if (B = N02(B), Q === "href" || Q === "src") {
            if (B = V31.trim(B), B === "#") return "#";
            if (!(B.substr(0, 7) === "http://" || B.substr(0, 8) === "https://" || B.substr(0, 7) === "mailto:" || B.substr(0, 4) === "tel:" || B.substr(0, 11) === "data:image/" || B.substr(0, 6) === "ftp://" || B.substr(0, 2) === "./" || B.substr(0, 3) === "../" || B[0] === "#" || B[0] === "/")) return ""
        } else if (Q === "background") {
            if (K31.lastIndex = 0, K31.test(B)) return ""
        } else if (Q === "style") {
            if (H02.lastIndex = 0, H02.test(B)) return "";
            if (D02.lastIndex = 0, D02.test(B)) {
                if (K31.lastIndex = 0, K31.test(B)) return ""
            }
            if (G !== !1) G = G || E02, B = G.process(B)
        }
        return B = L02(B), B
    }
    var jt3 = /</g,
        Tt3 = />/g,
        Pt3 = /"/g,
        St3 = /&quot;/g,
        xt3 = /&#([a-zA-Z0-9]*);?/gim,
        yt3 = /&colon;?/gim,
        vt3 = /&newline;?/gim,
        K31 = /((j\s*a\s*v\s*a|v\s*b|l\s*i\s*v\s*e)\s*s\s*c\s*r\s*i\s*p\s*t\s*|m\s*o\s*c\s*h\s*a):/gi,
        H02 = /e\s*x\s*p\s*r\s*e\s*s\s*s\s*i\s*o\s*n\s*\(.*/gi,
        D02 = /u\s*r\s*l\s*\(.*/gi;

    function C02(A) {
        return A.replace(Pt3, "&quot;")
    }

    function $02(A) {
        return A.replace(St3, '"')
    }

    function U02(A) {
        return A.replace(xt3, function(B, G) {
            return G[0] === "x" || G[0] === "X" ? String.fromCharCode(parseInt(G.substr(1), 16)) : String.fromCharCode(parseInt(G, 10))
        })
    }

    function w02(A) {
        return A.replace(yt3, ":").replace(vt3, " ")
    }

    function q02(A) {
        var Q = "";
        for (var B = 0, G = A.length; B < G; B++) Q += A.charCodeAt(B) < 32 ? " " : A.charAt(B);
        return V31.trim(Q)
    }

    function N02(A) {
        return A = $02(A), A = U02(A), A = w02(A), A = q02(A), A
    }

    function L02(A) {
        return A = C02(A), A = z02(A), A
    }

    function kt3() {
        return ""
    }

    function bt3(A, Q) {
        if (typeof Q !== "function") Q = function() {};
        var B = !Array.isArray(A);

        function G(J) {
            if (B) return !0;
            return V31.indexOf(A, J) !== -1
        }
        var Z = [],
            Y = !1;
        return {
            onIgnoreTag: function(J, X, I) {
                if (G(J))
                    if (I.isClosing) {
                        var W = "[/removed]",
                            K = I.position + W.length;
                        return Z.push([Y !== !1 ? Y : I.position, K]), Y = !1, W
                    } else {
                        if (!Y) Y = I.position;
                        return "[removed]"
                    }
                else return Q(J, X, I)
            },
            remove: function(J) {
                var X = "",
                    I = 0;
                return V31.forEach(Z, function(W) {
                    X += J.slice(I, W[0]), I = W[1]
                }), X += J.slice(I), X
            }
        }
    }

    function ft3(A) {
        var Q = "",
            B = 0;
        while (B < A.length) {
            var G = A.indexOf("<!--", B);
            if (G === -1) {
                Q += A.slice(B);
                break
            }
            Q += A.slice(B, G);
            var Z = A.indexOf("-->", G);
            if (Z === -1) break;
            B = Z + 3
        }
        return Q
    }

    function ht3(A) {
        var Q = A.split("");
        return Q = Q.filter(function(B) {
            var G = B.charCodeAt(0);
            if (G === 127) return !1;
            if (G <= 31) {
                if (G === 10 || G === 13) return !0;
                return !1
            }
            return !0
        }), Q.join("")
    }
    gt3.whiteList = F02();
    gt3.getDefaultWhiteList = F02;
    gt3.onTag = Lt3;
    gt3.onIgnoreTag = Ot3;
    gt3.onTagAttr = Mt3;
    gt3.onIgnoreTagAttr = Rt3;
    gt3.safeAttrValue = _t3;
    gt3.escapeHtml = z02;
    gt3.escapeQuote = C02;
    gt3.unescapeQuote = $02;
    gt3.escapeHtmlEntities = U02;
    gt3.escapeDangerHtml5Entities = w02;
    gt3.clearNonPrintableCharacter = q02;
    gt3.friendlyAttrValue = N02;
    gt3.escapeAttrValue = L02;
    gt3.onIgnoreTagStripAll = kt3;
    gt3.StripTagBody = bt3;
    gt3.stripCommentTag = ft3;
    gt3.stripBlankChar = ht3;
    gt3.attributeWrapSign = '"';
    gt3.cssFilter = E02;
    gt3.getDefaultCSSWhiteList = Nt3
});
