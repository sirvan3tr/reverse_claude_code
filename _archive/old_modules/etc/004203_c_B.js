var c_B = U((lNG, p_B) => {
    var m_B = mr1(),
        d_B = lNG;
    (function() {
        function A(W) {
            return W < 10 ? "0" + W : W
        }
        var Q = /[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
            B = /[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
            G, Z, Y = {
                "\b": "\\b",
                "\t": "\\t",
                "\n": "\\n",
                "\f": "\\f",
                "\r": "\\r",
                '"': "\\\"",
                "\\": "\\\\"
            },
            J;

        function X(W) {
            return B.lastIndex = 0, B.test(W) ? '"' + W.replace(B, function(K) {
                var V = Y[K];
                return typeof V === "string" ? V : "\\u" + ("0000" + K.charCodeAt(0).toString(16)).slice(-4)
            }) + '"' : '"' + W + '"'
        }

        function I(W, K) {
            var V, H, D, F, E = G,
                z, $ = K[W],
                L = $ != null && ($ instanceof m_B || m_B.isBigNumber($));
            if ($ && typeof $ === "object" && typeof $.toJSON === "function") $ = $.toJSON(W);
            if (typeof J === "function") $ = J.call(K, W, $);
            switch (typeof $) {
                case "string":
                    if (L) return $;
                    else return X($);
                case "number":
                    return isFinite($) ? String($) : "null";
                case "boolean":
                case "null":
                case "bigint":
                    return String($);
                case "object":
                    if (!$) return "null";
                    if (G += Z, z = [], Object.prototype.toString.apply($) === "[object Array]") {
                        F = $.length;
                        for (V = 0; V < F; V += 1) z[V] = I(V, $) || "null";
                        return D = z.length === 0 ? "[]" : G ? `[
` + G + z.join(`,
` + G) + `
` + E + "]" : "[" + z.join(",") + "]", G = E, D
                    }
                    if (J && typeof J === "object") {
                        F = J.length;
                        for (V = 0; V < F; V += 1)
                            if (typeof J[V] === "string") {
                                if (H = J[V], D = I(H, $), D) z.push(X(H) + (G ? ": " : ":") + D)
                            }
                    } else Object.keys($).forEach(function(N) {
                        var M = I(N, $);
                        if (M) z.push(X(N) + (G ? ": " : ":") + M)
                    });
                    return D = z.length === 0 ? "{}" : G ? `{
` + G + z.join(`,
` + G) + `
` + E + "}" : "{" + z.join(",") + "}", G = E, D
            }
        }
        if (typeof d_B.stringify !== "function") d_B.stringify = function(W, K, V) {
            var H;
            if (G = "", Z = "", typeof V === "number")
                for (H = 0; H < V; H += 1) Z += " ";
            else if (typeof V === "string") Z = V;
            if (J = K, K && typeof K !== "function" && (typeof K !== "object" || typeof K.length !== "number")) throw Error("JSON.stringify");
            return I("", {
                "": W
            })
        }
    })()
});
