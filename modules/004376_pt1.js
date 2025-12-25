function pt1() {
    return {
        name: "decompressResponsePolicy",
        async sendRequest(A, Q) {
            if (A.method !== "HEAD") A.headers.set("Accept-Encoding", "gzip,deflate");
            return Q(A)
        }
    }
}

