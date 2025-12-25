var FbQ = U((UGA) => {
    var u88 = UGA && UGA.__importDefault || function(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    };
    Object.defineProperty(UGA, "__esModule", {
        value: !0
    });
    UGA.parseProxyResponse = void 0;
    var m88 = u88(st()),
        OaA = (0, m88.default)("https-proxy-agent:parse-proxy-response");

    function d88(A) {
        return new Promise((Q, B) => {
            let G = 0,
                Z = [];

            function Y() {
                let K = A.read();
                if (K) W(K);
                else A.once("readable", Y)
            }

            function J() {
                A.removeListener("end", X), A.removeListener("error", I), A.removeListener("readable", Y)
            }

            function X() {
                J(), OaA("onend"), B(Error("Proxy connection ended before receiving CONNECT response"))
            }

            function I(K) {
                J(), OaA("onerror %o", K), B(K)
            }

            function W(K) {
                Z.push(K), G += K.length;
                let V = Buffer.concat(Z, G),
                    H = V.indexOf(`\r
\r
`);
                if (H === -1) {
                    OaA("have not received end of HTTP headers yet..."), Y();
                    return
                }
                let D = V.slice(0, H).toString("ascii").split(`\r
`),
                    F = D.shift();
                if (!F) return A.destroy(), B(Error("No header received from proxy CONNECT response"));
                let E = F.split(" "),
                    z = +E[1],
                    $ = E.slice(2).join(" "),
                    L = {};
                for (let N of D) {
                    if (!N) continue;
                    let M = N.indexOf(":");
                    if (M === -1) return A.destroy(), B(Error(`Invalid header from proxy CONNECT response: "${N}"`));
                    let R = N.slice(0, M).toLowerCase(),
                        j = N.slice(M + 1).trimStart(),
                        P = L[R];
                    if (typeof P === "string") L[R] = [P, j];
                    else if (Array.isArray(P)) P.push(j);
                    else L[R] = j
                }
                OaA("got proxy server response: %o %o", F, L), J(), Q({
                    connect: {
                        statusCode: z,
                        statusText: $,
                        headers: L
                    },
                    buffered: V
                })
            }
            A.on("error", I), A.on("end", X), Y()
        })
    }
    UGA.parseProxyResponse = d88
});
