var nWQ = U((I7A) => {
    var zv4 = I7A && I7A.__awaiter || function(A, Q, B, G) {
        function Z(Y) {
            return Y instanceof B ? Y : new B(function(J) {
                J(Y)
            })
        }
        return new(B || (B = Promise))(function(Y, J) {
            function X(K) {
                try {
                    W(G.next(K))
                } catch (V) {
                    J(V)
                }
            }

            function I(K) {
                try {
                    W(G.throw(K))
                } catch (V) {
                    J(V)
                }
            }

            function W(K) {
                K.done ? Y(K.value) : Z(K.value).then(X, I)
            }
            W((G = G.apply(A, Q || [])).next())
        })
    };
    Object.defineProperty(I7A, "__esModule", {
        value: !0
    });
    I7A._fetchTxtRecords = void 0;
    var Cv4 = new Uint8Array([0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 13, 102, 101, 97, 116, 117, 114, 101, 97, 115, 115, 101, 116, 115, 3, 111, 114, 103, 0, 0, 16, 0, 1]),
        $v4 = "https://cloudflare-dns.com/dns-query",
        Uv4 = ["i", "e", "d"],
        wv4 = 200;

    function qv4(A) {
        return zv4(this, void 0, void 0, function*() {
            let Q = yield A($v4, {
                method: "POST",
                headers: {
                    "Content-Type": "application/dns-message",
                    Accept: "application/dns-message"
                },
                body: Cv4
            });
            if (!Q.ok) {
                let Z = Error("Failed to fetch TXT records from DNS");
                throw Z.name = "DnsTxtFetchError", Z
            }
            let B = yield Q.arrayBuffer(), G = new Uint8Array(B);
            return Nv4(G)
        })
    }
    I7A._fetchTxtRecords = qv4;

    function Nv4(A) {
        let Q = A.findIndex((G, Z) => Z < wv4 && String.fromCharCode(G) === "=" && Uv4.includes(String.fromCharCode(A[Z - 1])));
        if (Q === -1) {
            let G = Error("Failed to parse TXT records from DNS");
            throw G.name = "DnsTxtParseError", G
        }
        let B = "";
        for (let G = Q - 1; G < A.length; G++) B += String.fromCharCode(A[G]);
        return B.split(",")
    }
});
