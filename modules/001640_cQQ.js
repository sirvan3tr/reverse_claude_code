var cQQ = O(() => {
    vZ();
    Hj();
    pQQ = x7.hasStandardBrowserEnv ? {
        write(A, Q, B, G, Z, Y) {
            let J = [A + "=" + encodeURIComponent(Q)];
            o1.isNumber(B) && J.push("expires=" + new Date(B).toGMTString()), o1.isString(G) && J.push("path=" + G), o1.isString(Z) && J.push("domain=" + Z), Y === !0 && J.push("secure"), document.cookie = J.join("; ")
        },
        read(A) {
            let Q = document.cookie.match(new RegExp("(^|;\\s*)(" + A + ")=([^;]*)"));
            return Q ? decodeURIComponent(Q[3]) : null
        },
        remove(A) {
            this.write(A, "", Date.now() - 86400000)
        }
    } : {
        write() {},
        read() {
            return null
        },
        remove() {}
    }
});

