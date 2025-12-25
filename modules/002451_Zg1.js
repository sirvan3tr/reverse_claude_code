var Zg1 = U((E1G, WcQ) => {
    function lK8(A) {
        for (let Q = 0; Q < A.length; ++Q) {
            let B = A.charCodeAt(Q);
            if (B >= 0 && B <= 8 || B >= 10 && B <= 31 || B === 127) return !0
        }
        return !1
    }

    function YcQ(A) {
        for (let Q = 0; Q < A.length; ++Q) {
            let B = A.charCodeAt(Q);
            if (B < 33 || B > 126 || B === 34 || B === 40 || B === 41 || B === 60 || B === 62 || B === 64 || B === 44 || B === 59 || B === 58 || B === 92 || B === 47 || B === 91 || B === 93 || B === 63 || B === 61 || B === 123 || B === 125) throw Error("Invalid cookie name")
        }
    }

    function JcQ(A) {
        let Q = A.length,
            B = 0;
        if (A[0] === '"') {
            if (Q === 1 || A[Q - 1] !== '"') throw Error("Invalid cookie value");
            --Q, ++B
        }
        while (B < Q) {
            let G = A.charCodeAt(B++);
            if (G < 33 || G > 126 || G === 34 || G === 44 || G === 59 || G === 92) throw Error("Invalid cookie value")
        }
    }

    function XcQ(A) {
        for (let Q = 0; Q < A.length; ++Q) {
            let B = A.charCodeAt(Q);
            if (B < 32 || B === 127 || B === 59) throw Error("Invalid cookie path")
        }
    }

    function iK8(A) {
        if (A.startsWith("-") || A.endsWith(".") || A.endsWith("-")) throw Error("Invalid cookie domain")
    }
    var nK8 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        aK8 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        noA = Array(61).fill(0).map((A, Q) => Q.toString().padStart(2, "0"));

    function IcQ(A) {
        if (typeof A === "number") A = new Date(A);
        return `${nK8[A.getUTCDay()]}, ${noA[A.getUTCDate()]} ${aK8[A.getUTCMonth()]} ${A.getUTCFullYear()} ${noA[A.getUTCHours()]}:${noA[A.getUTCMinutes()]}:${noA[A.getUTCSeconds()]} GMT`
    }

    function oK8(A) {
        if (A < 0) throw Error("Invalid cookie max-age")
    }

    function rK8(A) {
        if (A.name.length === 0) return null;
        YcQ(A.name), JcQ(A.value);
        let Q = [`${A.name}=${A.value}`];
        if (A.name.startsWith("__Secure-")) A.secure = !0;
        if (A.name.startsWith("__Host-")) A.secure = !0, A.domain = null, A.path = "/";
        if (A.secure) Q.push("Secure");
        if (A.httpOnly) Q.push("HttpOnly");
        if (typeof A.maxAge === "number") oK8(A.maxAge), Q.push(`Max-Age=${A.maxAge}`);
        if (A.domain) iK8(A.domain), Q.push(`Domain=${A.domain}`);
        if (A.path) XcQ(A.path), Q.push(`Path=${A.path}`);
        if (A.expires && A.expires.toString() !== "Invalid Date") Q.push(`Expires=${IcQ(A.expires)}`);
        if (A.sameSite) Q.push(`SameSite=${A.sameSite}`);
        for (let B of A.unparsed) {
            if (!B.includes("=")) throw Error("Invalid unparsed");
            let [G, ...Z] = B.split("=");
            Q.push(`${G.trim()}=${Z.join("=")}`)
        }
        return Q.join("; ")
    }
    WcQ.exports = {
        isCTLExcludingHtab: lK8,
        validateCookieName: YcQ,
        validateCookiePath: XcQ,
        validateCookieValue: JcQ,
        toIMFDate: IcQ,
        stringify: rK8
    }
});
