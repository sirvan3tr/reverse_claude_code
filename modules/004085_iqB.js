var iqB = U((cqB) => {
    Object.defineProperty(cqB, "__esModule", {
        value: !0
    });
    cqB.AwsCrc32 = void 0;
    var dqB = Xo1(),
        Wo1 = Io1(),
        pqB = V01(),
        TG3 = function() {
            function A() {
                this.crc32 = new pqB.Crc32
            }
            return A.prototype.update = function(Q) {
                if ((0, Wo1.isEmptyData)(Q)) return;
                this.crc32.update((0, Wo1.convertToBuffer)(Q))
            }, A.prototype.digest = function() {
                return dqB.__awaiter(this, void 0, void 0, function() {
                    return dqB.__generator(this, function(Q) {
                        return [2, (0, Wo1.numToUint8)(this.crc32.digest())]
                    })
                })
            }, A.prototype.reset = function() {
                this.crc32 = new pqB.Crc32
            }, A
        }();
    cqB.AwsCrc32 = TG3
});
