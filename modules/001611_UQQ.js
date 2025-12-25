class UQQ {
    constructor(A, Q) {
        let {
            escapeName: B
        } = this.constructor, G = o1.isString(Q), Z = `Content-Disposition: form-data; name="${B(A)}"${!G&&Q.name?`; filename="${B(Q.name)}"`:""}${xc}`;
        if (G) Q = kzA.encode(String(Q).replace(/\r?\n|\r\n?/g, xc));
        else Z += `Content-Type: ${Q.type||"application/octet-stream"}${xc}`;
        this.headers = kzA.encode(Z + xc), this.contentLength = G ? Q.byteLength : Q.size, this.size = this.headers.byteLength + this.contentLength + lQ4, this.name = A, this.value = Q
    }
    async * encode() {
        yield this.headers;
        let {
            value: A
        } = this;
        if (o1.isTypedArray(A)) yield A;
        else yield* RmA(A);
        yield cQ4
    }
    static escapeName(A) {
        return String(A).replace(/[\r\n"]/g, (Q) => ({
            "\r": "%0D",
            "\n": "%0A",
            '"': "%22"
        })[Q])
    }
}
