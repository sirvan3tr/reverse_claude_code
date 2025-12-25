var DO1 = U((EYQ) => {
    Object.defineProperty(EYQ, "__esModule", {
        value: !0
    });
    var DYQ = LA("path"),
        pO4 = CQ();

    function FYQ(A) {
        return A.replace(/^[A-Z]:/, "").replace(/\\/g, "/")
    }

    function cO4(A = process.argv[1] ? pO4.dirname(process.argv[1]) : process.cwd(), Q = DYQ.sep === "\\") {
        let B = Q ? FYQ(A) : A;
        return (G) => {
            if (!G) return;
            let Z = Q ? FYQ(G) : G,
                {
                    dir: Y,
                    base: J,
                    ext: X
                } = DYQ.posix.parse(Z);
            if (X === ".js" || X === ".mjs" || X === ".cjs") J = J.slice(0, X.length * -1);
            if (!Y) Y = ".";
            let I = Y.lastIndexOf("/node_modules");
            if (I > -1) return `${Y.slice(I+14).replace(/\//g,".")}:${J}`;
            if (Y.startsWith(B)) {
                let W = Y.slice(B.length + 1).replace(/\//g, ".");
                if (W) W += ":";
                return W += J, W
            }
            return J
        }
    }
    EYQ.createGetModuleFromFilename = cO4
});
