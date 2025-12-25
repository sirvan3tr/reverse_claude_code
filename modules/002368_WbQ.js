var WbQ = U((yU) => {
    var P88 = yU && yU.__createBinding || (Object.create ? function(A, Q, B, G) {
            if (G === void 0) G = B;
            var Z = Object.getOwnPropertyDescriptor(Q, B);
            if (!Z || ("get" in Z ? !Q.__esModule : Z.writable || Z.configurable)) Z = {
                enumerable: !0,
                get: function() {
                    return Q[B]
                }
            };
            Object.defineProperty(A, G, Z)
        } : function(A, Q, B, G) {
            if (G === void 0) G = B;
            A[G] = Q[B]
        }),
        S88 = yU && yU.__setModuleDefault || (Object.create ? function(A, Q) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: Q
            })
        } : function(A, Q) {
            A.default = Q
        }),
        XbQ = yU && yU.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var Q = {};
            if (A != null) {
                for (var B in A)
                    if (B !== "default" && Object.prototype.hasOwnProperty.call(A, B)) P88(Q, A, B)
            }
            return S88(Q, A), Q
        };
    Object.defineProperty(yU, "__esModule", {
        value: !0
    });
    yU.req = yU.json = yU.toBuffer = void 0;
    var x88 = XbQ(LA("http")),
        y88 = XbQ(LA("https"));
    async function IbQ(A) {
        let Q = 0,
            B = [];
        for await (let G of A) Q += G.length, B.push(G);
        return Buffer.concat(B, Q)
    }
    yU.toBuffer = IbQ;
    async function v88(A) {
        let B = (await IbQ(A)).toString("utf8");
        try {
            return JSON.parse(B)
        } catch (G) {
            let Z = G;
            throw Z.message += ` (input: ${B})`, Z
        }
    }
    yU.json = v88;

    function k88(A, Q = {}) {
        let G = ((typeof A === "string" ? A : A.href).startsWith("https:") ? y88 : x88).request(A, Q),
            Z = new Promise((Y, J) => {
                G.once("response", Y).once("error", J).end()
            });
        return G.then = Z.then.bind(Z), G
    }
    yU.req = k88
});
