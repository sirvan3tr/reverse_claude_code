var Y$A = U((WWQ) => {
    Object.defineProperty(WWQ, "__esModule", {
        value: !0
    });
    WWQ.StatsigMetadataProvider = WWQ.SDK_VERSION = void 0;
    WWQ.SDK_VERSION = "3.12.1";
    var DM1 = {
        sdkVersion: WWQ.SDK_VERSION,
        sdkType: "js-mono"
    };
    WWQ.StatsigMetadataProvider = {
        get: () => DM1,
        add: (A) => {
            DM1 = Object.assign(Object.assign({}, DM1), A)
        }
    }
});
