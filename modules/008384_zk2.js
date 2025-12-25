class zk2 {
    originalCommand;
    constructor(A) {
        this.originalCommand = A
    }
    toString() {
        return this.originalCommand
    }
    getPipeSegments() {
        try {
            let A = KE0(this.originalCommand),
                Q = [],
                B = [];
            for (let G of A)
                if (G === "|") {
                    if (B.length > 0) Q.push(B.join(" ")), B = []
                } else B.push(G);
            if (B.length > 0) Q.push(B.join(" "));
            return Q.length > 0 ? Q : [this.originalCommand]
        } catch {
            return [this.originalCommand]
        }
    }
    withoutOutputRedirections() {
        if (!this.originalCommand.includes(">")) return this.originalCommand;
        let {
            commandWithoutRedirections: A,
            redirections: Q
        } = FS(this.originalCommand);
        return Q.length > 0 ? A : this.originalCommand
    }
    getOutputRedirections() {
        let {
            redirections: A
        } = FS(this.originalCommand);
        return A
    }
}
