var gb2 = U((fcZ, hb2) => {
    hb2.exports = fb2;
    var pp5 = pF();

    function fb2(A, Q) {
        this.root = A, this.filter = Q, this.lastModTime = A.lastModTime, this.done = !1, this.cache = [], this.traverse()
    }
    fb2.prototype = Object.create(Object.prototype, {
        length: {
            get: function() {
                if (this.checkcache(), !this.done) this.traverse();
                return this.cache.length
            }
        },
        item: {
            value: function(A) {
                if (this.checkcache(), !this.done && A >= this.cache.length) this.traverse();
                return this.cache[A]
            }
        },
        checkcache: {
            value: function() {
                if (this.lastModTime !== this.root.lastModTime) {
                    for (var A = this.cache.length - 1; A >= 0; A--) this[A] = void 0;
                    this.cache.length = 0, this.done = !1, this.lastModTime = this.root.lastModTime
                }
            }
        },
        traverse: {
            value: function(A) {
                if (A !== void 0) A++;
                var Q;
                while ((Q = this.next()) !== null)
                    if (this[this.cache.length] = Q, this.cache.push(Q), A && this.cache.length === A) return;
                this.done = !0
            }
        },
        next: {
            value: function() {
                var A = this.cache.length === 0 ? this.root : this.cache[this.cache.length - 1],
                    Q;
                if (A.nodeType === pp5.DOCUMENT_NODE) Q = A.documentElement;
                else Q = A.nextElement(this.root);
                while (Q) {
                    if (this.filter(Q)) return Q;
                    Q = Q.nextElement(this.root)
                }
                return null
            }
        }
    })
});
