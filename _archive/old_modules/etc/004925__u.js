class _u {
    constructor() {
        this.pkceGenerator = new F10, this.guidGenerator = new yRA, this.hashUtils = new mQA
    }
    base64UrlEncode() {
        throw Error("Method not implemented.")
    }
    encodeKid() {
        throw Error("Method not implemented.")
    }
    createNewGuid() {
        return this.guidGenerator.generateGuid()
    }
    base64Encode(A) {
        return Iw.base64Encode(A)
    }
    base64Decode(A) {
        return Iw.base64Decode(A)
    }
    generatePkceCodes() {
        return this.pkceGenerator.generatePkceCodes()
    }
    getPublicKeyThumbprint() {
        throw Error("Method not implemented.")
    }
    removeTokenBindingKey() {
        throw Error("Method not implemented.")
    }
    clearKeystore() {
        throw Error("Method not implemented.")
    }
    signJwt() {
        throw Error("Method not implemented.")
    }
    async hashString(A) {
        return Iw.base64EncodeUrl(this.hashUtils.sha256(A).toString(zF.BASE64), zF.BASE64)
    }
}
