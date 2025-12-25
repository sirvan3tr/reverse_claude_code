class x91 {
    constructor(A = []) {
        if (this.content = [], this.indent = 0, this) this.args = A
    }
    indented(A) {
        this.indent += 1, A(this), this.indent -= 1
    }
    write(A) {
        if (typeof A === "function") {
            A(this, {
                execution: "sync"
            }), A(this, {
                execution: "async"
            });
            return
        }
        let B = A.split(`
`).filter((Y) => Y),
            G = Math.min(...B.map((Y) => Y.length - Y.trimStart().length)),
            Z = B.map((Y) => Y.slice(G)).map((Y) => " ".repeat(this.indent * 2) + Y);
        for (let Y of Z) this.content.push(Y)
    }
    compile() {
        let A = Function,
            Q = this?.args,
            G = [...(this?.content ?? [""]).map((Z) => `  ${Z}`)];
        return new A(...Q, G.join(`
`))
    }
}
