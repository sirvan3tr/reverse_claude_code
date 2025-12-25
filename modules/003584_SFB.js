class SFB {
    constructor(A, Q, B) {
        this.fsw = B;
        let G = A;
        this.path = A = A.replace(C23, ""), this.watchPath = G, this.fullWatchPath = l3.resolve(G), this.dirParts = [], this.dirParts.forEach((Z) => {
            if (Z.length > 1) Z.pop()
        }), this.followSymlinks = Q, this.statMethod = Q ? L23 : O23
    }
    entryPath(A) {
        return l3.join(this.watchPath, l3.relative(this.watchPath, A.fullPath))
    }
    filterPath(A) {
        let {
            stats: Q
        } = A;
        if (Q && Q.isSymbolicLink()) return this.filterDir(A);
        let B = this.entryPath(A);
        return this.fsw._isntIgnored(B, Q) && this.fsw._hasReadPermissions(Q)
    }
    filterDir(A) {
        return this.fsw._isntIgnored(this.entryPath(A), A.stats)
    }
}

