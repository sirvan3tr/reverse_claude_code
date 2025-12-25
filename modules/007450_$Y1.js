var $Y1 = U((gN2) => {
    Object.defineProperty(gN2, "__esModule", {
        value: !0
    });
    gN2.AlwaysOnSampler = void 0;
    var dj5 = SxA();
    class hN2 {
        shouldSample() {
            return {
                decision: dj5.SamplingDecision.RECORD_AND_SAMPLED
            }
        }
        toString() {
            return "AlwaysOnSampler"
        }
    }
    gN2.AlwaysOnSampler = hN2
});
