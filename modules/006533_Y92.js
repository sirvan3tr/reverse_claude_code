var Y92 = U((G92) => {
    Object.defineProperty(G92, "__esModule", {
        value: !0
    });
    G92.DestroyerOfModules = void 0;
    var r31 = j70(),
        fWA = LA("path"),
        y70 = x70();
    class B92 {
        constructor({
            rootDirectory: A,
            walker: Q,
            shouldKeepModuleTest: B
        }) {
            if (A) this.walker = new y70.Walker(A);
            else if (Q) this.walker = Q;
            else throw Error("Must either provide rootDirectory or walker argument");
            if (B) this.shouldKeepFn = B
        }
        async destroyModule(A, Q) {
            if (Q.get(A)) {
                let G = fWA.resolve(A, "node_modules");
                if (!await r31.pathExists(G)) return;
                for (let Z of await r31.readdir(G))
                    if (Z.startsWith("@"))
                        for (let Y of await r31.readdir(fWA.resolve(G, Z))) await this.destroyModule(fWA.resolve(G, Z, Y), Q);
                    else await this.destroyModule(fWA.resolve(G, Z), Q)
            } else await r31.remove(A)
        }
        async collectKeptModules({
            relativePaths: A = !1
        }) {
            let Q = await this.walker.walkTree(),
                B = new Map,
                G = fWA.resolve(this.walker.getRootModule());
            for (let Z of Q)
                if (this.shouldKeepModule(Z)) {
                    let Y = Z.path;
                    if (A) Y = Y.replace(`${G}${fWA.sep}`, "");
                    B.set(Y, Z)
                } return B
        }
        async destroy() {
            await this.destroyModule(this.walker.getRootModule(), await this.collectKeptModules({
                relativePaths: !1
            }))
        }
        shouldKeepModule(A) {
            let Q = A.depType === y70.DepType.DEV || A.depType === y70.DepType.DEV_OPTIONAL;
            return this.shouldKeepFn ? this.shouldKeepFn(A, Q) : !Q
        }
    }
    G92.DestroyerOfModules = B92
});
