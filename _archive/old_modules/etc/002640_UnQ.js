var UnQ = U((CnQ) => {
    Object.defineProperty(CnQ, "__esModule", {
        value: !0
    });
    CnQ.ruleSet = void 0;
    var XnQ = "required",
        R8 = "type",
        b7 = "fn",
        f7 = "argv",
        Di = "ref",
        riQ = !1,
        Yu1 = !0,
        Hi = "booleanEquals",
        GF = "stringEquals",
        InQ = "sigv4",
        WnQ = "sts",
        KnQ = "us-east-1",
        hJ = "endpoint",
        siQ = "https://sts.{Region}.{PartitionResult#dnsSuffix}",
        ny = "tree",
        MZA = "error",
        Xu1 = "getAttr",
        tiQ = {
            [XnQ]: !1,
            [R8]: "string"
        },
        Ju1 = {
            [XnQ]: !0,
            default: !1,
            [R8]: "boolean"
        },
        VnQ = {
            [Di]: "Endpoint"
        },
        eiQ = {
            [b7]: "isSet",
            [f7]: [{
                [Di]: "Region"
            }]
        },
        ZF = {
            [Di]: "Region"
        },
        AnQ = {
            [b7]: "aws.partition",
            [f7]: [ZF],
            assign: "PartitionResult"
        },
        HnQ = {
            [Di]: "UseFIPS"
        },
        DnQ = {
            [Di]: "UseDualStack"
        },
        pE = {
            url: "https://sts.amazonaws.com",
            properties: {
                authSchemes: [{
                    name: InQ,
                    signingName: WnQ,
                    signingRegion: KnQ
                }]
            },
            headers: {}
        },
        UN = {},
        QnQ = {
            conditions: [{
                [b7]: GF,
                [f7]: [ZF, "aws-global"]
            }],
            [hJ]: pE,
            [R8]: hJ
        },
        FnQ = {
            [b7]: Hi,
            [f7]: [HnQ, !0]
        },
        EnQ = {
            [b7]: Hi,
            [f7]: [DnQ, !0]
        },
        BnQ = {
            [b7]: Xu1,
            [f7]: [{
                [Di]: "PartitionResult"
            }, "supportsFIPS"]
        },
        znQ = {
            [Di]: "PartitionResult"
        },
        GnQ = {
            [b7]: Hi,
            [f7]: [!0, {
                [b7]: Xu1,
                [f7]: [znQ, "supportsDualStack"]
            }]
        },
        ZnQ = [{
            [b7]: "isSet",
            [f7]: [VnQ]
        }],
        YnQ = [FnQ],
        JnQ = [EnQ],
        PE8 = {
            version: "1.0",
            parameters: {
                Region: tiQ,
                UseDualStack: Ju1,
                UseFIPS: Ju1,
                Endpoint: tiQ,
                UseGlobalEndpoint: Ju1
            },
            rules: [{
                conditions: [{
                    [b7]: Hi,
                    [f7]: [{
                        [Di]: "UseGlobalEndpoint"
                    }, Yu1]
                }, {
                    [b7]: "not",
                    [f7]: ZnQ
                }, eiQ, AnQ, {
                    [b7]: Hi,
                    [f7]: [HnQ, riQ]
                }, {
                    [b7]: Hi,
                    [f7]: [DnQ, riQ]
                }],
                rules: [{
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "ap-northeast-1"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "ap-south-1"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "ap-southeast-1"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "ap-southeast-2"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, QnQ, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "ca-central-1"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "eu-central-1"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "eu-north-1"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "eu-west-1"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "eu-west-2"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "eu-west-3"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "sa-east-1"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, KnQ]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "us-east-2"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "us-west-1"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    conditions: [{
                        [b7]: GF,
                        [f7]: [ZF, "us-west-2"]
                    }],
                    endpoint: pE,
                    [R8]: hJ
                }, {
                    endpoint: {
                        url: siQ,
                        properties: {
                            authSchemes: [{
                                name: InQ,
                                signingName: WnQ,
                                signingRegion: "{Region}"
                            }]
                        },
                        headers: UN
                    },
                    [R8]: hJ
                }],
                [R8]: ny
            }, {
                conditions: ZnQ,
                rules: [{
                    conditions: YnQ,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    [R8]: MZA
                }, {
                    conditions: JnQ,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    [R8]: MZA
                }, {
                    endpoint: {
                        url: VnQ,
                        properties: UN,
                        headers: UN
                    },
                    [R8]: hJ
                }],
                [R8]: ny
            }, {
                conditions: [eiQ],
                rules: [{
                    conditions: [AnQ],
                    rules: [{
                        conditions: [FnQ, EnQ],
                        rules: [{
                            conditions: [{
                                [b7]: Hi,
                                [f7]: [Yu1, BnQ]
                            }, GnQ],
                            rules: [{
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: UN,
                                    headers: UN
                                },
                                [R8]: hJ
                            }],
                            [R8]: ny
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            [R8]: MZA
                        }],
                        [R8]: ny
                    }, {
                        conditions: YnQ,
                        rules: [{
                            conditions: [{
                                [b7]: Hi,
                                [f7]: [BnQ, Yu1]
                            }],
                            rules: [{
                                conditions: [{
                                    [b7]: GF,
                                    [f7]: [{
                                        [b7]: Xu1,
                                        [f7]: [znQ, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://sts.{Region}.amazonaws.com",
                                    properties: UN,
                                    headers: UN
                                },
                                [R8]: hJ
                            }, {
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: UN,
                                    headers: UN
                                },
                                [R8]: hJ
                            }],
                            [R8]: ny
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            [R8]: MZA
                        }],
                        [R8]: ny
                    }, {
                        conditions: JnQ,
                        rules: [{
                            conditions: [GnQ],
                            rules: [{
                                endpoint: {
                                    url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: UN,
                                    headers: UN
                                },
                                [R8]: hJ
                            }],
                            [R8]: ny
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            [R8]: MZA
                        }],
                        [R8]: ny
                    }, QnQ, {
                        endpoint: {
                            url: siQ,
                            properties: UN,
                            headers: UN
                        },
                        [R8]: hJ
                    }],
                    [R8]: ny
                }],
                [R8]: ny
            }, {
                error: "Invalid Configuration: Missing Region",
                [R8]: MZA
            }]
        };
    CnQ.ruleSet = PE8
});
