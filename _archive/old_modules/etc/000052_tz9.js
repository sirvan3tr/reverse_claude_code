function tz9(A) {
    var Q = this.has(A) && delete this.__data__[A];
    return this.size -= Q ? 1 : 0, Q
}
