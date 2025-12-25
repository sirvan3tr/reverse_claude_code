var woQ = U(($oQ) => {
    Object.defineProperty($oQ, "__esModule", {
        value: !0
    });
    $oQ.ruleSet = void 0;
    var FoQ = "required",
        cE = "fn",
        lE = "argv",
        TZA = "ref",
        ZoQ = !0,
        YoQ = "isSet",
        PqA = "booleanEquals",
        jZA = "error",
        ay = "endpoint",
        Kg = "tree",
        nu1 = "PartitionResult",
        au1 = "getAttr",
        jqA = "stringEquals",
        JoQ = {
            [FoQ]: !1,
            type: "string"
        },
        XoQ = {
            [FoQ]: !0,
            default: !1,
            type: "boolean"
        },
        IoQ = {
            [TZA]: "Endpoint"
        },
        EoQ = {
            [cE]: PqA,
            [lE]: [{
                [TZA]: "UseFIPS"
            }, !0]
        },
        zoQ = {
            [cE]: PqA,
            [lE]: [{
                [TZA]: "UseDualStack"
            }, !0]
        },
        wK = {},
        TqA = {
            [TZA]: "Region"
        },
        WoQ = {
            [cE]: au1,
            [lE]: [{
                [TZA]: nu1
            }, "supportsFIPS"]
        },
        CoQ = {
            [TZA]: nu1
        },
        KoQ = {
            [cE]: PqA,
            [lE]: [!0, {
                [cE]: au1,
                [lE]: [CoQ, "supportsDualStack"]
            }]
        },
        VoQ = [EoQ],
        HoQ = [zoQ],
        DoQ = [TqA],
        Vq8 = {
            version: "1.0",
            parameters: {
                Region: JoQ,
                UseDualStack: XoQ,
                UseFIPS: XoQ,
                Endpoint: JoQ
            },
            rules: [{
                conditions: [{
                    [cE]: YoQ,
                    [lE]: [IoQ]
                }],
                rules: [{
                    conditions: VoQ,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: jZA
                }, {
                    conditions: HoQ,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: jZA
                }, {
                    endpoint: {
                        url: IoQ,
                        properties: wK,
                        headers: wK
                    },
                    type: ay
                }],
                type: Kg
            }, {
                conditions: [{
                    [cE]: YoQ,
                    [lE]: DoQ
                }],
                rules: [{
                    conditions: [{
                        [cE]: "aws.partition",
                        [lE]: DoQ,
                        assign: nu1
                    }],
                    rules: [{
                        conditions: [EoQ, zoQ],
                        rules: [{
                            conditions: [{
                                [cE]: PqA,
                                [lE]: [ZoQ, WoQ]
                            }, KoQ],
                            rules: [{
                                conditions: [{
                                    [cE]: jqA,
                                    [lE]: [TqA, "us-east-1"]
                                }],
                                endpoint: {
                                    url: "https://cognito-identity-fips.us-east-1.amazonaws.com",
                                    properties: wK,
                                    headers: wK
                                },
                                type: ay
                            }, {
                                conditions: [{
                                    [cE]: jqA,
                                    [lE]: [TqA, "us-east-2"]
                                }],
                                endpoint: {
                                    url: "https://cognito-identity-fips.us-east-2.amazonaws.com",
                                    properties: wK,
                                    headers: wK
                                },
                                type: ay
                            }, {
                                conditions: [{
                                    [cE]: jqA,
                                    [lE]: [TqA, "us-west-1"]
                                }],
                                endpoint: {
                                    url: "https://cognito-identity-fips.us-west-1.amazonaws.com",
                                    properties: wK,
                                    headers: wK
                                },
                                type: ay
                            }, {
                                conditions: [{
                                    [cE]: jqA,
                                    [lE]: [TqA, "us-west-2"]
                                }],
                                endpoint: {
                                    url: "https://cognito-identity-fips.us-west-2.amazonaws.com",
                                    properties: wK,
                                    headers: wK
                                },
                                type: ay
                            }, {
                                endpoint: {
                                    url: "https://cognito-identity-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: wK,
                                    headers: wK
                                },
                                type: ay
                            }],
                            type: Kg
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: jZA
                        }],
                        type: Kg
                    }, {
                        conditions: VoQ,
                        rules: [{
                            conditions: [{
                                [cE]: PqA,
                                [lE]: [WoQ, ZoQ]
                            }],
                            rules: [{
                                endpoint: {
                                    url: "https://cognito-identity-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: wK,
                                    headers: wK
                                },
                                type: ay
                            }],
                            type: Kg
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: jZA
                        }],
                        type: Kg
                    }, {
                        conditions: HoQ,
                        rules: [{
                            conditions: [KoQ],
                            rules: [{
                                conditions: [{
                                    [cE]: jqA,
                                    [lE]: ["aws", {
                                        [cE]: au1,
                                        [lE]: [CoQ, "name"]
                                    }]
                                }],
                                endpoint: {
                                    url: "https://cognito-identity.{Region}.amazonaws.com",
                                    properties: wK,
                                    headers: wK
                                },
                                type: ay
                            }, {
                                endpoint: {
                                    url: "https://cognito-identity.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: wK,
                                    headers: wK
                                },
                                type: ay
                            }],
                            type: Kg
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: jZA
                        }],
                        type: Kg
                    }, {
                        endpoint: {
                            url: "https://cognito-identity.{Region}.{PartitionResult#dnsSuffix}",
                            properties: wK,
                            headers: wK
                        },
                        type: ay
                    }],
                    type: Kg
                }],
                type: Kg
            }, {
                error: "Invalid Configuration: Missing Region",
                type: jZA
            }]
        };
    $oQ.ruleSet = Vq8
});
