var c9Q = U((p9Q) => {
    Object.defineProperty(p9Q, "__esModule", {
        value: !0
    });

    function g9Q(A, Q) {
        let B = 0;
        for (let G = A.length - 1; G >= 0; G--) {
            let Z = A[G];
            if (Z === ".") A.splice(G, 1);
            else if (Z === "..") A.splice(G, 1), B++;
            else if (B) A.splice(G, 1), B--
        }
        if (Q)
            for (; B--; B) A.unshift("..");
        return A
    }
    var D34 = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;

    function u9Q(A) {
        let Q = A.length > 1024 ? `<truncated>${A.slice(-1024)}` : A,
            B = D34.exec(Q);
        return B ? B.slice(1) : []
    }

    function FN1(...A) {
        let Q = "",
            B = !1;
        for (let G = A.length - 1; G >= -1 && !B; G--) {
            let Z = G >= 0 ? A[G] : "/";
            if (!Z) continue;
            Q = `${Z}/${Q}`, B = Z.charAt(0) === "/"
        }
        return Q = g9Q(Q.split("/").filter((G) => !!G), !B).join("/"), (B ? "/" : "") + Q || "."
    }

    function h9Q(A) {
        let Q = 0;
        for (; Q < A.length; Q++)
            if (A[Q] !== "") break;
        let B = A.length - 1;
        for (; B >= 0; B--)
            if (A[B] !== "") break;
        if (Q > B) return [];
        return A.slice(Q, B - Q + 1)
    }

    function F34(A, Q) {
        A = FN1(A).slice(1), Q = FN1(Q).slice(1);
        let B = h9Q(A.split("/")),
            G = h9Q(Q.split("/")),
            Z = Math.min(B.length, G.length),
            Y = Z;
        for (let X = 0; X < Z; X++)
            if (B[X] !== G[X]) {
                Y = X;
                break
            } let J = [];
        for (let X = Y; X < B.length; X++) J.push("..");
        return J = J.concat(G.slice(Y)), J.join("/")
    }

    function m9Q(A) {
        let Q = d9Q(A),
            B = A.slice(-1) === "/",
            G = g9Q(A.split("/").filter((Z) => !!Z), !Q).join("/");
        if (!G && !Q) G = ".";
        if (G && B) G += "/";
        return (Q ? "/" : "") + G
    }

    function d9Q(A) {
        return A.charAt(0) === "/"
    }

    function E34(...A) {
        return m9Q(A.join("/"))
    }

    function z34(A) {
        let Q = u9Q(A),
            B = Q[0],
            G = Q[1];
        if (!B && !G) return ".";
        if (G) G = G.slice(0, G.length - 1);
        return B + G
    }

    function C34(A, Q) {
        let B = u9Q(A)[2];
        if (Q && B.slice(Q.length * -1) === Q) B = B.slice(0, B.length - Q.length);
        return B
    }
    p9Q.basename = C34;
    p9Q.dirname = z34;
    p9Q.isAbsolute = d9Q;
    p9Q.join = E34;
    p9Q.normalizePath = m9Q;
    p9Q.relative = F34;
    p9Q.resolve = FN1
});
