var QV2 = U((jEZ, AV2) => {
    AV2.exports = pk;
    var eK2 = SG1();
    (pk.prototype = Object.create(eK2.prototype)).constructor = pk;
    var uo = dk();

    function pk() {
        eK2.call(this)
    }
    pk._configure = function() {
        pk.alloc = uo._Buffer_allocUnsafe, pk.writeBytesBuffer = uo.Buffer && uo.Buffer.prototype instanceof Uint8Array && uo.Buffer.prototype.set.name === "set" ? function(Q, B, G) {
            B.set(Q, G)
        } : function(Q, B, G) {
            if (Q.copy) Q.copy(B, G, 0, Q.length);
            else
                for (var Z = 0; Z < Q.length;) B[G++] = Q[Z++]
        }
    };
    pk.prototype.bytes = function(Q) {
        if (uo.isString(Q)) Q = uo._Buffer_from(Q, "base64");
        var B = Q.length >>> 0;
        if (this.uint32(B), B) this._push(pk.writeBytesBuffer, B, Q);
        return this
    };

    function PH5(A, Q, B) {
        if (A.length < 40) uo.utf8.write(A, Q, B);
        else if (Q.utf8Write) Q.utf8Write(A, B);
        else Q.write(A, B)
    }
    pk.prototype.string = function(Q) {
        var B = uo.Buffer.byteLength(Q);
        if (this.uint32(B), B) this._push(PH5, B, Q);
        return this
    };
    pk._configure()
});
