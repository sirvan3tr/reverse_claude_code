var hE0 = U((TcZ, $b2) => {
    $b2.exports = {
        serializeOne: Np5,
        ɵescapeMatchingClosingTag: Eb2,
        ɵescapeClosingCommentTag: zb2,
        ɵescapeProcessingInstructionContent: Cb2
    };
    var Fb2 = jI(),
        n9A = Fb2.NAMESPACE,
        Vb2 = {
            STYLE: !0,
            SCRIPT: !0,
            XMP: !0,
            IFRAME: !0,
            NOEMBED: !0,
            NOFRAMES: !0,
            PLAINTEXT: !0
        },
        zp5 = {
            area: !0,
            base: !0,
            basefont: !0,
            bgsound: !0,
            br: !0,
            col: !0,
            embed: !0,
            frame: !0,
            hr: !0,
            img: !0,
            input: !0,
            keygen: !0,
            link: !0,
            meta: !0,
            param: !0,
            source: !0,
            track: !0,
            wbr: !0
        },
        Cp5 = {},
        Hb2 = /[&<>\u00A0]/g,
        Db2 = /[&"<>\u00A0]/g;

    function $p5(A) {
        if (!Hb2.test(A)) return A;
        return A.replace(Hb2, (Q) => {
            switch (Q) {
                case "&":
                    return "&amp;";
                case "<":
                    return "&lt;";
                case ">":
                    return "&gt;";
                case " ":
                    return "&nbsp;"
            }
        })
    }

    function Up5(A) {
        if (!Db2.test(A)) return A;
        return A.replace(Db2, (Q) => {
            switch (Q) {
                case "<":
                    return "&lt;";
                case ">":
                    return "&gt;";
                case "&":
                    return "&amp;";
                case '"':
                    return "&quot;";
                case " ":
                    return "&nbsp;"
            }
        })
    }

    function wp5(A) {
        var Q = A.namespaceURI;
        if (!Q) return A.localName;
        if (Q === n9A.XML) return "xml:" + A.localName;
        if (Q === n9A.XLINK) return "xlink:" + A.localName;
        if (Q === n9A.XMLNS)
            if (A.localName === "xmlns") return "xmlns";
            else return "xmlns:" + A.localName;
        return A.name
    }

    function Eb2(A, Q) {
        let B = "</" + Q;
        if (!A.toLowerCase().includes(B)) return A;
        let G = [...A],
            Z = A.matchAll(new RegExp(B, "ig"));
        for (let Y of Z) G[Y.index] = "&lt;";
        return G.join("")
    }
    var qp5 = /--!?>/;

    function zb2(A) {
        if (!qp5.test(A)) return A;
        return A.replace(/(--\!?)>/g, "$1&gt;")
    }

    function Cb2(A) {
        return A.includes(">") ? A.replaceAll(">", "&gt;") : A
    }

    function Np5(A, Q) {
        var B = "";
        switch (A.nodeType) {
            case 1:
                var G = A.namespaceURI,
                    Z = G === n9A.HTML,
                    Y = Z || G === n9A.SVG || G === n9A.MATHML ? A.localName : A.tagName;
                B += "<" + Y;
                for (var J = 0, X = A._numattrs; J < X; J++) {
                    var I = A._attr(J);
                    if (B += " " + wp5(I), I.value !== void 0) B += '="' + Up5(I.value) + '"'
                }
                if (B += ">", !(Z && zp5[Y])) {
                    var W = A.serialize();
                    if (Vb2[Y.toUpperCase()]) W = Eb2(W, Y);
                    if (Z && Cp5[Y] && W.charAt(0) === `
`) B += `
`;
                    B += W, B += "</" + Y + ">"
                }
                break;
            case 3:
            case 4:
                var K;
                if (Q.nodeType === 1 && Q.namespaceURI === n9A.HTML) K = Q.tagName;
                else K = "";
                if (Vb2[K] || K === "NOSCRIPT" && Q.ownerDocument._scripting_enabled) B += A.data;
                else B += $p5(A.data);
                break;
            case 8:
                B += "<!--" + zb2(A.data) + "-->";
                break;
            case 7:
                let V = Cb2(A.data);
                B += "<?" + A.target + " " + V + "?>";
                break;
            case 10:
                B += "<!DOCTYPE " + A.name, B += ">";
                break;
            default:
                Fb2.InvalidStateError()
        }
        return B
    }
});
