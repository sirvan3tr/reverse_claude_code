var ZRQ = U((BRQ) => {
    Object.defineProperty(BRQ, "__esModule", {
        value: !0
    });
    BRQ.ruleSet = void 0;
    var iMQ = "required",
        L8 = "type",
        v7 = "fn",
        k7 = "argv",
        Ll = "ref",
        kMQ = !1,
        eS1 = !0,
        Nl = "booleanEquals",
        tD = "stringEquals",
        nMQ = "sigv4",
        aMQ = "sts",
        oMQ = "us-east-1",
        kJ = "endpoint",
        bMQ = "https://sts.{Region}.{PartitionResult#dnsSuffix}",
        Fy = "tree",
        QGA = "error",
        Qx1 = "getAttr",
        fMQ = {
            [iMQ]: !1,
            [L8]: "string"
        },
        Ax1 = {
            [iMQ]: !0,
            default: !1,
            [L8]: "boolean"
        },
        rMQ = {
            [Ll]: "Endpoint"
        },
        hMQ = {
            [v7]: "isSet",
            [k7]: [{
                [Ll]: "Region"
            }]
        },
        eD = {
            [Ll]: "Region"
        },
        gMQ = {
            [v7]: "aws.partition",
            [k7]: [eD],
            assign: "PartitionResult"
        },
        sMQ = {
            [Ll]: "UseFIPS"
        },
        tMQ = {
            [Ll]: "UseDualStack"
        },
        vE = {
            url: "https://sts.amazonaws.com",
            properties: {
                authSchemes: [{
                    name: nMQ,
                    signingName: aMQ,
                    signingRegion: oMQ
                }]
            },
            headers: {}
        },
        JN = {},
        uMQ = {
            conditions: [{
                [v7]: tD,
                [k7]: [eD, "aws-global"]
            }],
            [kJ]: vE,
            [L8]: kJ
        },
        eMQ = {
            [v7]: Nl,
            [k7]: [sMQ, !0]
        },
        ARQ = {
            [v7]: Nl,
            [k7]: [tMQ, !0]
        },
        mMQ = {
            [v7]: Qx1,
            [k7]: [{
                [Ll]: "PartitionResult"
            }, "supportsFIPS"]
        },
        QRQ = {
            [Ll]: "PartitionResult"
        },
        dMQ = {
            [v7]: Nl,
            [k7]: [!0, {
                [v7]: Qx1,
                [k7]: [QRQ, "supportsDualStack"]
            }]
        },
        pMQ = [{
            [v7]: "isSet",
            [k7]: [rMQ]
        }],
        cMQ = [eMQ],
        lMQ = [ARQ],
        GW6 = {
            version: "1.0",
            parameters: {
                Region: fMQ,
                UseDualStack: Ax1,
                UseFIPS: Ax1,
                Endpoint: fMQ,
                UseGlobalEndpoint: Ax1
            },
            rules: [{
                conditions: [{
                    [v7]: Nl,
                    [k7]: [{
                        [Ll]: "UseGlobalEndpoint"
                    }, eS1]
                }, {
                    [v7]: "not",
                    [k7]: pMQ
                }, hMQ, gMQ, {
                    [v7]: Nl,
                    [k7]: [sMQ, kMQ]
                }, {
                    [v7]: Nl,
                    [k7]: [tMQ, kMQ]
                }],
                rules: [{
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "ap-northeast-1"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "ap-south-1"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "ap-southeast-1"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "ap-southeast-2"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, uMQ, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "ca-central-1"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "eu-central-1"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "eu-north-1"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "eu-west-1"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "eu-west-2"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "eu-west-3"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "sa-east-1"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, oMQ]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "us-east-2"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "us-west-1"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    conditions: [{
                        [v7]: tD,
                        [k7]: [eD, "us-west-2"]
                    }],
                    endpoint: vE,
                    [L8]: kJ
                }, {
                    endpoint: {
                        url: bMQ,
                        properties: {
                            authSchemes: [{
                                name: nMQ,
                                signingName: aMQ,
                                signingRegion: "{Region}"
                            }]
                        },
                        headers: JN
                    },
                    [L8]: kJ
                }],
                [L8]: Fy
            }, {
                conditions: pMQ,
                rules: [{
                    conditions: cMQ,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    [L8]: QGA
                }, {
                    conditions: lMQ,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    [L8]: QGA
                }, {
                    endpoint: {
                        url: rMQ,
                        properties: JN,
                        headers: JN
                    },
                    [L8]: kJ
                }],
                [L8]: Fy
            }, {
                conditions: [hMQ],
                rules: [{
                    conditions: [gMQ],
                    rules: [{
                        conditions: [eMQ, ARQ],
                        rules: [{
                            conditions: [{
                                [v7]: Nl,
                                [k7]: [eS1, mMQ]
                            }, dMQ],
                            rules: [{
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: JN,
                                    headers: JN
                                },
                                [L8]: kJ
                            }],
                            [L8]: Fy
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            [L8]: QGA
                        }],
                        [L8]: Fy
                    }, {
                        conditions: cMQ,
                        rules: [{
                            conditions: [{
                                [v7]: Nl,
                                [k7]: [mMQ, eS1]
                            }],
                            rules: [{
                                conditions: [{
                                    [v7]: tD,
                                    [k7]: [{
                                        [v7]: Qx1,
                                        [k7]: [QRQ, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://sts.{Region}.amazonaws.com",
                                    properties: JN,
                                    headers: JN
                                },
                                [L8]: kJ
                            }, {
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: JN,
                                    headers: JN
                                },
                                [L8]: kJ
                            }],
                            [L8]: Fy
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            [L8]: QGA
                        }],
                        [L8]: Fy
                    }, {
                        conditions: lMQ,
                        rules: [{
                            conditions: [dMQ],
                            rules: [{
                                endpoint: {
                                    url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: JN,
                                    headers: JN
                                },
                                [L8]: kJ
                            }],
                            [L8]: Fy
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            [L8]: QGA
                        }],
                        [L8]: Fy
                    }, uMQ, {
                        endpoint: {
                            url: bMQ,
                            properties: JN,
                            headers: JN
                        },
                        [L8]: kJ
                    }],
                    [L8]: Fy
                }],
                [L8]: Fy
            }, {
                error: "Invalid Configuration: Missing Region",
                [L8]: QGA
            }]
        };
    BRQ.ruleSet = GW6
});
