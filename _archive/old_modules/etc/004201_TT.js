var TT = U((bC) => {
    var ID3 = bC && bC.__createBinding || (Object.create ? function(A, Q, B, G) {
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
        WD3 = bC && bC.__exportStar || function(A, Q) {
            for (var B in A)
                if (B !== "default" && !Object.prototype.hasOwnProperty.call(Q, B)) ID3(Q, A, B)
        };
    Object.defineProperty(bC, "__esModule", {
        value: !0
    });
    bC.instance = bC.Gaxios = bC.GaxiosError = void 0;
    bC.request = VD3;
    var g_B = h_B();
    Object.defineProperty(bC, "Gaxios", {
        enumerable: !0,
        get: function() {
            return g_B.Gaxios
        }
    });
    var KD3 = xr1();
    Object.defineProperty(bC, "GaxiosError", {
        enumerable: !0,
        get: function() {
            return KD3.GaxiosError
        }
    });
    WD3(gr1(), bC);
    bC.instance = new g_B.Gaxios;
    async function VD3(A) {
        return bC.instance.request(A)
    }
});
