var CY1 = U((bN2) => {
    Object.defineProperty(bN2, "__esModule", {
        value: !0
    });
    bN2.AlwaysOffSampler = void 0;
    var mj5 = SxA();
    class kN2 {
        shouldSample() {
            return {
                decision: mj5.SamplingDecision.NOT_RECORD
            }
        }
        toString() {
            return "AlwaysOffSampler"
        }
    }
    bN2.AlwaysOffSampler = kN2
});
