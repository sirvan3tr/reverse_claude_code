var qCA = U((L8Q) => {
    Object.defineProperty(L8Q, "__esModule", {
        value: !0
    });
    var OV4 = CQ();

    function MV4(A, Q, B, G) {
        let Z = Object.entries(OV4.dropUndefinedKeys(G)).sort((Y, J) => Y[0].localeCompare(J[0]));
        return `${A}${Q}${B}${Z}`
    }

    function RV4(A) {
        let Q = 0;
        for (let B = 0; B < A.length; B++) {
            let G = A.charCodeAt(B);
            Q = (Q << 5) - Q + G, Q &= Q
        }
        return Q >>> 0
    }

    function _V4(A) {
        let Q = "";
        for (let B of A) {
            let G = Object.entries(B.tags),
                Z = G.length > 0 ? `|#${G.map(([Y,J])=>`${Y}:${J}`).join(",")}` : "";
            Q += `${B.name}@${B.unit}:${B.metric}|${B.metricType}${Z}|T${B.timestamp}
`
        }
        return Q
    }

    function jV4(A) {
        return A.replace(/[^\w]+/gi, "_")
    }

    function TV4(A) {
        return A.replace(/[^\w\-.]+/gi, "_")
    }

    function PV4(A) {
        return A.replace(/[^\w\-./]+/gi, "")
    }
    var SV4 = [
        [`
`, "\\n"],
        ["\r", "\\r"],
        ["\t", "\\t"],
        ["\\", "\\\\"],
        ["|", "\\u{7c}"],
        [",", "\\u{2c}"]
    ];

    function xV4(A) {
        for (let [Q, B] of SV4)
            if (A === Q) return B;
        return A
    }

    function yV4(A) {
        return [...A].reduce((Q, B) => Q + xV4(B), "")
    }

    function vV4(A) {
        let Q = {};
        for (let B in A)
            if (Object.prototype.hasOwnProperty.call(A, B)) {
                let G = PV4(B);
                Q[G] = yV4(String(A[B]))
            } return Q
    }
    L8Q.getBucketKey = MV4;
    L8Q.sanitizeMetricKey = TV4;
    L8Q.sanitizeTags = vV4;
    L8Q.sanitizeUnit = jV4;
    L8Q.serializeMetricBuckets = _V4;
    L8Q.simpleHash = RV4
});
