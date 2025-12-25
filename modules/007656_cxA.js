var cxA = U((gP5) => {
    function fP5(A, Q, B) {
        if (B === void 0) B = Array.prototype;
        if (A && typeof B.find === "function") return B.find.call(A, Q);
        for (var G = 0; G < A.length; G++)
            if (Object.prototype.hasOwnProperty.call(A, G)) {
                var Z = A[G];
                if (Q.call(void 0, Z, G, A)) return Z
            }
    }

    function uV0(A, Q) {
        if (Q === void 0) Q = Object;
        return Q && typeof Q.freeze === "function" ? Q.freeze(A) : A
    }

    function hP5(A, Q) {
        if (A === null || typeof A !== "object") throw TypeError("target is not an object");
        for (var B in Q)
            if (Object.prototype.hasOwnProperty.call(Q, B)) A[B] = Q[B];
        return A
    }
    var vM2 = uV0({
            HTML: "text/html",
            isHTML: function(A) {
                return A === vM2.HTML
            },
            XML_APPLICATION: "application/xml",
            XML_TEXT: "text/xml",
            XML_XHTML_APPLICATION: "application/xhtml+xml",
            XML_SVG_IMAGE: "image/svg+xml"
        }),
        kM2 = uV0({
            HTML: "http://www.w3.org/1999/xhtml",
            isHTML: function(A) {
                return A === kM2.HTML
            },
            SVG: "http://www.w3.org/2000/svg",
            XML: "http://www.w3.org/XML/1998/namespace",
            XMLNS: "http://www.w3.org/2000/xmlns/"
        });
    gP5.assign = hP5;
    gP5.find = fP5;
    gP5.freeze = uV0;
    gP5.MIME_TYPE = vM2;
    gP5.NAMESPACE = kM2
});
