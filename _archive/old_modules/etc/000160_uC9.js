function uC9(A, Q) {
    var B = this.__data__;
    if (B instanceof cp) {
        var G = B.__data__;
        if (!lp || G.length < gC9 - 1) return G.push([A, Q]), this.size = ++B.size, this;
        B = this.__data__ = new vt(G)
    }
    return B.set(A, Q), this.size = B.size, this
}
