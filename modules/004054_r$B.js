var r$B = U((a$B) => {
    Object.defineProperty(a$B, "__esModule", {
        value: !0
    });
    a$B.Sha256 = void 0;
    var n$B = va1(),
        h11 = ka1(),
        f11 = L$B(),
        fa1 = i$B(),
        i83 = function() {
            function A(Q) {
                this.secret = Q, this.hash = new f11.RawSha256, this.reset()
            }
            return A.prototype.update = function(Q) {
                if ((0, fa1.isEmptyData)(Q) || this.error) return;
                try {
                    this.hash.update((0, fa1.convertToBuffer)(Q))
                } catch (B) {
                    this.error = B
                }
            }, A.prototype.digestSync = function() {
                if (this.error) throw this.error;
                if (this.outer) {
                    if (!this.outer.finished) this.outer.update(this.hash.digest());
                    return this.outer.digest()
                }
                return this.hash.digest()
            }, A.prototype.digest = function() {
                return n$B.__awaiter(this, void 0, void 0, function() {
                    return n$B.__generator(this, function(Q) {
                        return [2, this.digestSync()]
                    })
                })
            }, A.prototype.reset = function() {
                if (this.hash = new f11.RawSha256, this.secret) {
                    this.outer = new f11.RawSha256;
                    var Q = n83(this.secret),
                        B = new Uint8Array(h11.BLOCK_SIZE);
                    B.set(Q);
                    for (var G = 0; G < h11.BLOCK_SIZE; G++) Q[G] ^= 54, B[G] ^= 92;
                    this.hash.update(Q), this.outer.update(B);
                    for (var G = 0; G < Q.byteLength; G++) Q[G] = 0
                }
            }, A
        }();
    a$B.Sha256 = i83;

    function n83(A) {
        var Q = (0, fa1.convertToBuffer)(A);
        if (Q.byteLength > h11.BLOCK_SIZE) {
            var B = new f11.RawSha256;
            B.update(Q), Q = B.digest()
        }
        var G = new Uint8Array(h11.BLOCK_SIZE);
        return G.set(Q), G
    }
});
