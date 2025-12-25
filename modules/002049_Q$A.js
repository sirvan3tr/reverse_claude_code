var Q$A = U((cIQ) => {
    Object.defineProperty(cIQ, "__esModule", {
        value: !0
    });
    cIQ.NetworkParam = cIQ.NetworkDefault = cIQ.Endpoint = void 0;
    cIQ.Endpoint = {
        _initialize: "initialize",
        _rgstr: "rgstr",
        _download_config_specs: "download_config_specs"
    };
    cIQ.NetworkDefault = {
        [cIQ.Endpoint._rgstr]: "https://prodregistryv2.org/v1",
        [cIQ.Endpoint._initialize]: "https://featureassets.org/v1",
        [cIQ.Endpoint._download_config_specs]: "https://api.statsigcdn.com/v1"
    };
    cIQ.NetworkParam = {
        EventCount: "ec",
        SdkKey: "k",
        SdkType: "st",
        SdkVersion: "sv",
        Time: "t",
        SessionID: "sid",
        StatsigEncoded: "se",
        IsGzipped: "gz"
    }
});
