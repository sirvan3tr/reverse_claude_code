var A92 = U((t22) => {
    Object.defineProperty(t22, "__esModule", {
        value: !0
    });
    t22.Walker = void 0;
    var rQ5 = st(),
        o31 = j70(),
        na = LA("path"),
        xR = T70(),
        S70 = r22(),
        Fm = rQ5("flora-colossus");
    class s22 {
        constructor(A) {
            if (this.modules = [], this.walkHistory = new Set, this.cache = null, !A || typeof A !== "string") throw Error("modulePath must be provided as a string");
            Fm(`creating walker with rootModule=${A}`), this.rootModule = A
        }
        relativeModule(A, Q) {
            return na.resolve(A, "node_modules", Q)
        }
        async loadPackageJSON(A) {
            let Q = na.resolve(A, "package.json");
            if (await o31.pathExists(Q)) {
                let B = await o31.readJson(Q);
                if (!B.dependencies) B.dependencies = {};
                if (!B.devDependencies) B.devDependencies = {};
                if (!B.optionalDependencies) B.optionalDependencies = {};
                return B
            }
            return null
        }
        async walkDependenciesForModuleInModule(A, Q, B) {
            let G = Q,
                Z = null,
                Y = null;
            while (!Z && this.relativeModule(G, A) !== Y)
                if (Y = this.relativeModule(G, A), await o31.pathExists(Y)) Z = Y;
                else {
                    if (na.basename(na.dirname(G)) !== "node_modules") G = na.dirname(G);
                    G = na.dirname(na.dirname(G))
                } if (!Z && B !== xR.DepType.OPTIONAL && B !== xR.DepType.DEV_OPTIONAL) throw Error(`Failed to locate module "${A}" from "${Q}"

        This normally means that either you have deleted this package already somehow (check your ignore settings if using electron-packager).  Or your module installation failed.`);
            if (Z) await this.walkDependenciesForModule(Z, B)
        }
        async detectNativeModuleType(A, Q) {
            if (Q.dependencies["prebuild-install"]) return S70.NativeModuleType.PREBUILD;
            else if (await o31.pathExists(na.join(A, "binding.gyp"))) return S70.NativeModuleType.NODE_GYP;
            return S70.NativeModuleType.NONE
        }
        async walkDependenciesForModule(A, Q) {
            if (Fm("walk reached:", A, " Type is:", xR.DepType[Q]), this.walkHistory.has(A)) {
                Fm("already walked this route");
                let G = this.modules.find((Z) => Z.path === A);
                if ((0, xR.depTypeGreater)(Q, G.depType)) Fm(`existing module has a type of "${G.depType}", new module type would be "${Q}" therefore updating`), G.depType = Q;
                return
            }
            let B = await this.loadPackageJSON(A);
            if (!B) {
                Fm("walk hit a dead end, this module is incomplete");
                return
            }
            this.walkHistory.add(A), this.modules.push({
                depType: Q,
                nativeModuleType: await this.detectNativeModuleType(A, B),
                path: A,
                name: B.name
            });
            for (let G in B.dependencies) {
                if (G in B.optionalDependencies) {
                    Fm(`found ${G} in prod deps of ${A} but it is also marked optional`);
                    continue
                }
                await this.walkDependenciesForModuleInModule(G, A, (0, xR.childDepType)(Q, xR.DepType.PROD))
            }
            for (let G in B.optionalDependencies) await this.walkDependenciesForModuleInModule(G, A, (0, xR.childDepType)(Q, xR.DepType.OPTIONAL));
            if (Q === xR.DepType.ROOT) {
                Fm("we're still at the beginning, walking down the dev route");
                for (let G in B.devDependencies) await this.walkDependenciesForModuleInModule(G, A, (0, xR.childDepType)(Q, xR.DepType.DEV))
            }
        }
        async walkTree() {
            if (Fm("starting tree walk"), !this.cache) this.cache = new Promise(async (A, Q) => {
                this.modules = [];
                try {
                    await this.walkDependenciesForModule(this.rootModule, xR.DepType.ROOT)
                } catch (B) {
                    Q(B);
                    return
                }
                A(this.modules)
            });
            else Fm("tree walk in progress / completed already, waiting for existing walk to complete");
            return await this.cache
        }
        getRootModule() {
            return this.rootModule
        }
    }
    t22.Walker = s22
});
