var DxQ = U((VxQ) => {
    Object.defineProperty(VxQ, "__esModule", {
        value: !0
    });
    VxQ.AwsCrc32 = void 0;
    var WxQ = XZ(),
        Wk1 = Ik1(),
        KxQ = Kk1(),
        zn6 = function() {
            function A() {
                this.crc32 = new KxQ.Crc32
            }
            return A.prototype.update = function(Q) {
                if ((0, Wk1.isEmptyData)(Q)) return;
                this.crc32.update((0, Wk1.convertToBuffer)(Q))
            }, A.prototype.digest = function() {
                return WxQ.__awaiter(this, void 0, void 0, function() {
                    return WxQ.__generator(this, function(Q) {
                        return [2, (0, Wk1.numToUint8)(this.crc32.digest())]
                    })
                })
            }, A.prototype.reset = function() {
                this.crc32 = new KxQ.Crc32
            }, A
        }();
    VxQ.AwsCrc32 = zn6
});
