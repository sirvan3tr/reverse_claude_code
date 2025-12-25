var WVQ = U((Zy) => {
    var ik4 = Zy && Zy.__createBinding || (Object.create ? function(A, Q, B, G) {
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
        nk4 = Zy && Zy.__exportStar || function(A, Q) {
            for (var B in A)
                if (B !== "default" && !Object.prototype.hasOwnProperty.call(Q, B)) ik4(Q, A, B)
        };
    Object.defineProperty(Zy, "__esModule", {
        value: !0
    });
    Zy.StatsigClient = void 0;
    var IVQ = XVQ();
    Zy.StatsigClient = IVQ.default;
    nk4(Gl(), Zy);
    __STATSIG__ = Object.assign(Object.assign({}, __STATSIG__ !== null && __STATSIG__ !== void 0 ? __STATSIG__ : {}), {
        StatsigClient: IVQ.default
    });
    Zy.default = __STATSIG__
});
