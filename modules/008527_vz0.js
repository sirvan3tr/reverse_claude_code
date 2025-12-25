var vz0 = U((dc5) => {
    var Jh2 = oHA(),
        hc5 = Pz0(),
        gc5 = jI(),
        uc5 = II1(),
        mc5 = dc5.elements = {},
        Xh2 = Object.create(null);
    dc5.createElement = function(A, Q, B) {
        var G = Xh2[Q] || yz0;
        return new G(A, Q, B)
    };

    function xz0(A) {
        return hc5(A, yz0, mc5, Xh2)
    }
    var yz0 = xz0({
        superclass: Jh2,
        name: "SVGElement",
        ctor: function(Q, B, G) {
            Jh2.call(this, Q, B, gc5.NAMESPACE.SVG, G)
        },
        props: {
            style: {
                get: function() {
                    if (!this._style) this._style = new uc5(this);
                    return this._style
                }
            }
        }
    });
    xz0({
        name: "SVGSVGElement",
        ctor: function(Q, B, G) {
            yz0.call(this, Q, B, G)
        },
        tag: "svg",
        props: {
            createSVGRect: {
                value: function() {
                    return dc5.createElement(this.ownerDocument, "rect", null)
                }
            }
        }
    });
    xz0({
        tags: ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "linearGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"]
    })
});
