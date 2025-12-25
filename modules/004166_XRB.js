var XRB = U((aK3) => {
    var {
        URL: iK3,
        URLSearchParams: nK3
    } = YRB(), MT = Fr1(), JRB = i01(), t01 = {
        Array,
        Object,
        Promise,
        String,
        TypeError
    };
    iK3.install(t01, ["Window"]);
    nK3.install(t01, ["Window"]);
    aK3.URL = t01.URL;
    aK3.URLSearchParams = t01.URLSearchParams;
    aK3.parseURL = MT.parseURL;
    aK3.basicURLParse = MT.basicURLParse;
    aK3.serializeURL = MT.serializeURL;
    aK3.serializePath = MT.serializePath;
    aK3.serializeHost = MT.serializeHost;
    aK3.serializeInteger = MT.serializeInteger;
    aK3.serializeURLOrigin = MT.serializeURLOrigin;
    aK3.setTheUsername = MT.setTheUsername;
    aK3.setThePassword = MT.setThePassword;
    aK3.cannotHaveAUsernamePasswordPort = MT.cannotHaveAUsernamePasswordPort;
    aK3.hasAnOpaquePath = MT.hasAnOpaquePath;
    aK3.percentDecodeString = JRB.percentDecodeString;
    aK3.percentDecodeBytes = JRB.percentDecodeBytes
});
