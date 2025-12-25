var DG2 = U((wG5) => {
    var VY0 = gPA(),
        HY0 = wo(),
        A4 = HY0.TAG_NAMES,
        kF = HY0.NAMESPACES,
        $71 = HY0.ATTRS,
        HG2 = {
            TEXT_HTML: "text/html",
            APPLICATION_XML: "application/xhtml+xml"
        },
        FG5 = {
            attributename: "attributeName",
            attributetype: "attributeType",
            basefrequency: "baseFrequency",
            baseprofile: "baseProfile",
            calcmode: "calcMode",
            clippathunits: "clipPathUnits",
            diffuseconstant: "diffuseConstant",
            edgemode: "edgeMode",
            filterunits: "filterUnits",
            glyphref: "glyphRef",
            gradienttransform: "gradientTransform",
            gradientunits: "gradientUnits",
            kernelmatrix: "kernelMatrix",
            kernelunitlength: "kernelUnitLength",
            keypoints: "keyPoints",
            keysplines: "keySplines",
            keytimes: "keyTimes",
            lengthadjust: "lengthAdjust",
            limitingconeangle: "limitingConeAngle",
            markerheight: "markerHeight",
            markerunits: "markerUnits",
            markerwidth: "markerWidth",
            maskcontentunits: "maskContentUnits",
            maskunits: "maskUnits",
            numoctaves: "numOctaves",
            pathlength: "pathLength",
            patterncontentunits: "patternContentUnits",
            patterntransform: "patternTransform",
            patternunits: "patternUnits",
            pointsatx: "pointsAtX",
            pointsaty: "pointsAtY",
            pointsatz: "pointsAtZ",
            preservealpha: "preserveAlpha",
            preserveaspectratio: "preserveAspectRatio",
            primitiveunits: "primitiveUnits",
            refx: "refX",
            refy: "refY",
            repeatcount: "repeatCount",
            repeatdur: "repeatDur",
            requiredextensions: "requiredExtensions",
            requiredfeatures: "requiredFeatures",
            specularconstant: "specularConstant",
            specularexponent: "specularExponent",
            spreadmethod: "spreadMethod",
            startoffset: "startOffset",
            stddeviation: "stdDeviation",
            stitchtiles: "stitchTiles",
            surfacescale: "surfaceScale",
            systemlanguage: "systemLanguage",
            tablevalues: "tableValues",
            targetx: "targetX",
            targety: "targetY",
            textlength: "textLength",
            viewbox: "viewBox",
            viewtarget: "viewTarget",
            xchannelselector: "xChannelSelector",
            ychannelselector: "yChannelSelector",
            zoomandpan: "zoomAndPan"
        },
        EG5 = {
            "xlink:actuate": {
                prefix: "xlink",
                name: "actuate",
                namespace: kF.XLINK
            },
            "xlink:arcrole": {
                prefix: "xlink",
                name: "arcrole",
                namespace: kF.XLINK
            },
            "xlink:href": {
                prefix: "xlink",
                name: "href",
                namespace: kF.XLINK
            },
            "xlink:role": {
                prefix: "xlink",
                name: "role",
                namespace: kF.XLINK
            },
            "xlink:show": {
                prefix: "xlink",
                name: "show",
                namespace: kF.XLINK
            },
            "xlink:title": {
                prefix: "xlink",
                name: "title",
                namespace: kF.XLINK
            },
            "xlink:type": {
                prefix: "xlink",
                name: "type",
                namespace: kF.XLINK
            },
            "xml:base": {
                prefix: "xml",
                name: "base",
                namespace: kF.XML
            },
            "xml:lang": {
                prefix: "xml",
                name: "lang",
                namespace: kF.XML
            },
            "xml:space": {
                prefix: "xml",
                name: "space",
                namespace: kF.XML
            },
            xmlns: {
                prefix: "",
                name: "xmlns",
                namespace: kF.XMLNS
            },
            "xmlns:xlink": {
                prefix: "xmlns",
                name: "xlink",
                namespace: kF.XMLNS
            }
        },
        zG5 = wG5.SVG_TAG_NAMES_ADJUSTMENT_MAP = {
            altglyph: "altGlyph",
            altglyphdef: "altGlyphDef",
            altglyphitem: "altGlyphItem",
            animatecolor: "animateColor",
            animatemotion: "animateMotion",
            animatetransform: "animateTransform",
            clippath: "clipPath",
            feblend: "feBlend",
            fecolormatrix: "feColorMatrix",
            fecomponenttransfer: "feComponentTransfer",
            fecomposite: "feComposite",
            feconvolvematrix: "feConvolveMatrix",
            fediffuselighting: "feDiffuseLighting",
            fedisplacementmap: "feDisplacementMap",
            fedistantlight: "feDistantLight",
            feflood: "feFlood",
            fefunca: "feFuncA",
            fefuncb: "feFuncB",
            fefuncg: "feFuncG",
            fefuncr: "feFuncR",
            fegaussianblur: "feGaussianBlur",
            feimage: "feImage",
            femerge: "feMerge",
            femergenode: "feMergeNode",
            femorphology: "feMorphology",
            feoffset: "feOffset",
            fepointlight: "fePointLight",
            fespecularlighting: "feSpecularLighting",
            fespotlight: "feSpotLight",
            fetile: "feTile",
            feturbulence: "feTurbulence",
            foreignobject: "foreignObject",
            glyphref: "glyphRef",
            lineargradient: "linearGradient",
            radialgradient: "radialGradient",
            textpath: "textPath"
        },
        CG5 = {
            [A4.B]: !0,
            [A4.BIG]: !0,
            [A4.BLOCKQUOTE]: !0,
            [A4.BODY]: !0,
            [A4.BR]: !0,
            [A4.CENTER]: !0,
            [A4.CODE]: !0,
            [A4.DD]: !0,
            [A4.DIV]: !0,
            [A4.DL]: !0,
            [A4.DT]: !0,
            [A4.EM]: !0,
            [A4.EMBED]: !0,
            [A4.H1]: !0,
            [A4.H2]: !0,
            [A4.H3]: !0,
            [A4.H4]: !0,
            [A4.H5]: !0,
            [A4.H6]: !0,
            [A4.HEAD]: !0,
            [A4.HR]: !0,
            [A4.I]: !0,
            [A4.IMG]: !0,
            [A4.LI]: !0,
            [A4.LISTING]: !0,
            [A4.MENU]: !0,
            [A4.META]: !0,
            [A4.NOBR]: !0,
            [A4.OL]: !0,
            [A4.P]: !0,
            [A4.PRE]: !0,
            [A4.RUBY]: !0,
            [A4.S]: !0,
            [A4.SMALL]: !0,
            [A4.SPAN]: !0,
            [A4.STRONG]: !0,
            [A4.STRIKE]: !0,
            [A4.SUB]: !0,
            [A4.SUP]: !0,
            [A4.TABLE]: !0,
            [A4.TT]: !0,
            [A4.U]: !0,
            [A4.UL]: !0,
            [A4.VAR]: !0
        };
    wG5.causesExit = function(A) {
        let Q = A.tagName;
        return Q === A4.FONT && (VY0.getTokenAttr(A, $71.COLOR) !== null || VY0.getTokenAttr(A, $71.SIZE) !== null || VY0.getTokenAttr(A, $71.FACE) !== null) ? !0 : CG5[Q]
    };
    wG5.adjustTokenMathMLAttrs = function(A) {
        for (let Q = 0; Q < A.attrs.length; Q++)
            if (A.attrs[Q].name === "definitionurl") {
                A.attrs[Q].name = "definitionURL";
                break
            }
    };
    wG5.adjustTokenSVGAttrs = function(A) {
        for (let Q = 0; Q < A.attrs.length; Q++) {
            let B = FG5[A.attrs[Q].name];
            if (B) A.attrs[Q].name = B
        }
    };
    wG5.adjustTokenXMLAttrs = function(A) {
        for (let Q = 0; Q < A.attrs.length; Q++) {
            let B = EG5[A.attrs[Q].name];
            if (B) A.attrs[Q].prefix = B.prefix, A.attrs[Q].name = B.name, A.attrs[Q].namespace = B.namespace
        }
    };
    wG5.adjustTokenSVGTagName = function(A) {
        let Q = zG5[A.tagName];
        if (Q) A.tagName = Q
    };

    function $G5(A, Q) {
        return Q === kF.MATHML && (A === A4.MI || A === A4.MO || A === A4.MN || A === A4.MS || A === A4.MTEXT)
    }

    function UG5(A, Q, B) {
        if (Q === kF.MATHML && A === A4.ANNOTATION_XML) {
            for (let G = 0; G < B.length; G++)
                if (B[G].name === $71.ENCODING) {
                    let Z = B[G].value.toLowerCase();
                    return Z === HG2.TEXT_HTML || Z === HG2.APPLICATION_XML
                }
        }
        return Q === kF.SVG && (A === A4.FOREIGN_OBJECT || A === A4.DESC || A === A4.TITLE)
    }
    wG5.isIntegrationPoint = function(A, Q, B, G) {
        if ((!G || G === kF.HTML) && UG5(A, Q, B)) return !0;
        if ((!G || G === kF.MATHML) && $G5(A, Q)) return !0;
        return !1
    }
});
