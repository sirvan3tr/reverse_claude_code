var AuA = (A) => !!A && typeof A === "object" && typeof A.removeListener === "function" && typeof A.emit === "function" && typeof A.reallyExit === "function" && typeof A.listeners === "function" && typeof A.kill === "function" && typeof A.pid === "number" && typeof A.on === "function",
    E$1, z$1, Fp9, Ep9 = (A) => {
        return {
            onExit(Q, B) {
                return A.onExit(Q, B)
            },
            load() {
                return A.load()
            },
            unload() {
                return A.unload()
            }
        }
    },
    Cd0, $d0, C$1, QuA, lR7, iR7;
