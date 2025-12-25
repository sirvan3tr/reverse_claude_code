var VZ1 = U((CCZ, Iz2) => {
    Iz2.exports = W9A;
    var MI0 = oo();
    ((W9A.prototype = Object.create(MI0.prototype)).constructor = W9A).className = "Method";
    var NVA = XD();

    function W9A(A, Q, B, G, Z, Y, J, X, I) {
        if (NVA.isObject(Z)) J = Z, Z = Y = void 0;
        else if (NVA.isObject(Y)) J = Y, Y = void 0;
        if (!(Q === void 0 || NVA.isString(Q))) throw TypeError("type must be a string");
        if (!NVA.isString(B)) throw TypeError("requestType must be a string");
        if (!NVA.isString(G)) throw TypeError("responseType must be a string");
        MI0.call(this, A, J), this.type = Q || "rpc", this.requestType = B, this.requestStream = Z ? !0 : void 0, this.responseType = G, this.responseStream = Y ? !0 : void 0, this.resolvedRequestType = null, this.resolvedResponseType = null, this.comment = X, this.parsedOptions = I
    }
    W9A.fromJSON = function(Q, B) {
        return new W9A(Q, B.type, B.requestType, B.responseType, B.requestStream, B.responseStream, B.options, B.comment, B.parsedOptions)
    };
    W9A.prototype.toJSON = function(Q) {
        var B = Q ? Boolean(Q.keepComments) : !1;
        return NVA.toObject(["type", this.type !== "rpc" && this.type || void 0, "requestType", this.requestType, "requestStream", this.requestStream, "responseType", this.responseType, "responseStream", this.responseStream, "options", this.options, "comment", B ? this.comment : void 0, "parsedOptions", this.parsedOptions])
    };
    W9A.prototype.resolve = function() {
        if (this.resolved) return this;
        return this.resolvedRequestType = this.parent.lookupType(this.requestType), this.resolvedResponseType = this.parent.lookupType(this.responseType), MI0.prototype.resolve.call(this)
    }
});
