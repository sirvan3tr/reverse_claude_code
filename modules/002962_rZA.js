class rZA {
    maxSize;
    content = "";
    isTruncated = !1;
    totalBytesReceived = 0;
    constructor(A = 67108736) {
        this.maxSize = A
    }
    append(A) {
        let Q = typeof A === "string" ? A : A.toString();
        if (this.totalBytesReceived += Q.length, this.isTruncated && this.content.length >= this.maxSize) return;
        if (this.content.length + Q.length > this.maxSize) {
            let B = this.maxSize - this.content.length;
            if (B > 0) this.content += Q.slice(0, B);
            this.isTruncated = !0
        } else this.content += Q
    }
    toString() {
        if (!this.isTruncated) return this.content;
        let A = this.totalBytesReceived - this.maxSize,
            Q = Math.round(A / 1024);
        return this.content + `
... [output truncated - ${Q}KB removed]`
    }
    clear() {
        this.content = "", this.isTruncated = !1, this.totalBytesReceived = 0
    }
    get length() {
        return this.content.length
    }
    get truncated() {
        return this.isTruncated
    }
    get totalBytes() {
        return this.totalBytesReceived
    }
}
