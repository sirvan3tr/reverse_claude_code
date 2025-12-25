var nQQ = O(() => {
    vZ();
    OmA();
    wmA();
    cq();
    He();
    Hj();
    kx();
    _mA();
    cw1();
    WB4 = typeof XMLHttpRequest < "u", iQQ = WB4 && function(A) {
        return new Promise(function(B, G) {
            let Z = TmA(A),
                Y = Z.data,
                J = HX.from(Z.headers).normalize(),
                {
                    responseType: X,
                    onUploadProgress: I,
                    onDownloadProgress: W
                } = Z,
                K, V, H, D, F;

            function E() {
                D && D(), F && F(), Z.cancelToken && Z.cancelToken.unsubscribe(K), Z.signal && Z.signal.removeEventListener("abort", K)
            }
            let z = new XMLHttpRequest;
            z.open(Z.method.toUpperCase(), Z.url, !0), z.timeout = Z.timeout;

            function $() {
                if (!z) return;
                let N = HX.from("getAllResponseHeaders" in z && z.getAllResponseHeaders()),
                    R = {
                        data: !X || X === "text" || X === "json" ? z.responseText : z.response,
                        status: z.status,
                        statusText: z.statusText,
                        headers: N,
                        config: A,
                        request: z
                    };
                bx(function(P) {
                    B(P), E()
                }, function(P) {
                    G(P), E()
                }, R), z = null
            }
            if ("onloadend" in z) z.onloadend = $;
            else z.onreadystatechange = function() {
                if (!z || z.readyState !== 4) return;
                if (z.status === 0 && !(z.responseURL && z.responseURL.indexOf("file:") === 0)) return;
                setTimeout($)
            };
            if (z.onabort = function() {
                    if (!z) return;
                    G(new Y2("Request aborted", Y2.ECONNABORTED, A, z)), z = null
                }, z.onerror = function() {
                    G(new Y2("Network Error", Y2.ERR_NETWORK, A, z)), z = null
                }, z.ontimeout = function() {
                    let M = Z.timeout ? "timeout of " + Z.timeout + "ms exceeded" : "timeout exceeded",
                        R = Z.transitional || i3A;
                    if (Z.timeoutErrorMessage) M = Z.timeoutErrorMessage;
                    G(new Y2(M, R.clarifyTimeoutError ? Y2.ETIMEDOUT : Y2.ECONNABORTED, A, z)), z = null
                }, Y === void 0 && J.setContentType(null), "setRequestHeader" in z) o1.forEach(J.toJSON(), function(M, R) {
                z.setRequestHeader(R, M)
            });
            if (!o1.isUndefined(Z.withCredentials)) z.withCredentials = !!Z.withCredentials;
            if (X && X !== "json") z.responseType = Z.responseType;
            if (W)[H, F] = ef(W, !0), z.addEventListener("progress", H);
            if (I && z.upload)[V, D] = ef(I), z.upload.addEventListener("progress", V), z.upload.addEventListener("loadend", D);
            if (Z.cancelToken || Z.signal) {
                if (K = (N) => {
                        if (!z) return;
                        G(!N || N.type ? new lq(null, A, z) : N), z.abort(), z = null
                    }, Z.cancelToken && Z.cancelToken.subscribe(K), Z.signal) Z.signal.aborted ? K() : Z.signal.addEventListener("abort", K)
            }
            let L = vzA(Z.url);
            if (L && x7.protocols.indexOf(L) === -1) {
                G(new Y2("Unsupported protocol " + L + ":", Y2.ERR_BAD_REQUEST, A));
                return
            }
            z.send(Y || null)
        })
    }
});
