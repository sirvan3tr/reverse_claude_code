var TmA = (A) => {
    let Q = Dj({}, A),
        {
            data: B,
            withXSRFToken: G,
            xsrfHeaderName: Z,
            xsrfCookieName: Y,
            headers: J,
            auth: X
        } = Q;
    if (Q.headers = J = HX.from(J), Q.url = Ve(De(Q.baseURL, Q.url, Q.allowAbsoluteUrls), A.params, A.paramsSerializer), X) J.set("Authorization", "Basic " + btoa((X.username || "") + ":" + (X.password ? unescape(encodeURIComponent(X.password)) : "")));
    let I;
    if (o1.isFormData(B)) {
        if (x7.hasStandardBrowserEnv || x7.hasStandardBrowserWebWorkerEnv) J.setContentType(void 0);
        else if ((I = J.getContentType()) !== !1) {
            let [W, ...K] = I ? I.split(";").map((V) => V.trim()).filter(Boolean) : [];
            J.setContentType([W || "multipart/form-data", ...K].join("; "))
        }
    }
    if (x7.hasStandardBrowserEnv) {
        if (G && o1.isFunction(G) && (G = G(Q)), G || G !== !1 && mQQ(Q.url)) {
            let W = Z && Y && pQQ.read(Y);
            if (W) J.set(Z, W)
        }
    }
    return Q
};
