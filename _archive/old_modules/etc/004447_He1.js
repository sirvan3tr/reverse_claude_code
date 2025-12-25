function He1() {
    return {
        name: rQ1,
        async sendRequest(A, Q) {
            var B;
            if (!A.multipartBody) return Q(A);
            if (A.body) throw Error("multipartBody and regular body cannot be set at the same time");
            let G = A.multipartBody.boundary,
                Z = (B = A.headers.get("Content-Type")) !== null && B !== void 0 ? B : "multipart/mixed",
                Y = Z.match(/^(multipart\/[^ ;]+)(?:; *boundary=(.+))?$/);
            if (!Y) throw Error(`Got multipart request body, but content-type header was not multipart: ${Z}`);
            let [, J, X] = Y;
            if (X && G && X !== G) throw Error(`Multipart boundary was specified as ${X} in the header, but got ${G} in the request body`);
            if (G !== null && G !== void 0 || (G = X), G) o$3(G);
            else G = d$3();
            return A.headers.set("Content-Type", `${J}; boundary=${G}`), await i$3(A, A.multipartBody.parts, G), A.multipartBody = void 0, Q(A)
        }
    }
}
