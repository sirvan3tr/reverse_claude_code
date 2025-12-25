class jd {
    constructor(A) {
        this.pattern = A
    }
    static isMultiMatch(A) {
        return Zc2(A, this.multiRegex)
    }
    static isSingleMatch(A) {
        return Zc2(A, this.singleRegex)
    }
    search() {}
}

