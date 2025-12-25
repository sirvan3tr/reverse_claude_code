var pOQ = U((mOQ) => {
    Object.defineProperty(mOQ, "__esModule", {
        value: !0
    });
    mOQ.ruleSet = void 0;
    var uOQ = "required",
        xE = "fn",
        yE = "argv",
        mh = "ref",
        xOQ = !0,
        yOQ = "isSet",
        CAA = "booleanEquals",
        t7A = "error",
        $l = "endpoint",
        Tj = "tree",
        viA = "PartitionResult",
        xS1 = "stringEquals",
        vOQ = {
            [uOQ]: !0,
            default: !1,
            type: "boolean"
        },
        kOQ = {
            [uOQ]: !1,
            type: "string"
        },
        bOQ = {
            [mh]: "Endpoint"
        },
        yS1 = {
            [xE]: CAA,
            [yE]: [{
                [mh]: "UseFIPS"
            }, !0]
        },
        vS1 = {
            [xE]: CAA,
            [yE]: [{
                [mh]: "UseDualStack"
            }, !0]
        },
        SE = {},
        kS1 = {
            [xE]: "getAttr",
            [yE]: [{
                [mh]: viA
            }, "name"]
        },
        xiA = {
            [xE]: CAA,
            [yE]: [{
                [mh]: "UseFIPS"
            }, !1]
        },
        yiA = {
            [xE]: CAA,
            [yE]: [{
                [mh]: "UseDualStack"
            }, !1]
        },
        fOQ = {
            [xE]: "getAttr",
            [yE]: [{
                [mh]: viA
            }, "supportsFIPS"]
        },
        hOQ = {
            [xE]: CAA,
            [yE]: [!0, {
                [xE]: "getAttr",
                [yE]: [{
                    [mh]: viA
                }, "supportsDualStack"]
            }]
        },
        gOQ = [{
            [mh]: "Region"
        }],
        NX6 = {
            version: "1.0",
            parameters: {
                UseDualStack: vOQ,
                UseFIPS: vOQ,
                Endpoint: kOQ,
                Region: kOQ
            },
            rules: [{
                conditions: [{
                    [xE]: yOQ,
                    [yE]: [bOQ]
                }],
                rules: [{
                    conditions: [yS1],
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: t7A
                }, {
                    rules: [{
                        conditions: [vS1],
                        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                        type: t7A
                    }, {
                        endpoint: {
                            url: bOQ,
                            properties: SE,
                            headers: SE
                        },
                        type: $l
                    }],
                    type: Tj
                }],
                type: Tj
            }, {
                rules: [{
                    conditions: [{
                        [xE]: yOQ,
                        [yE]: gOQ
                    }],
                    rules: [{
                        conditions: [{
                            [xE]: "aws.partition",
                            [yE]: gOQ,
                            assign: viA
                        }],
                        rules: [{
                            conditions: [{
                                [xE]: xS1,
                                [yE]: [kS1, "aws"]
                            }, xiA, yiA],
                            endpoint: {
                                url: "https://{Region}.signin.aws.amazon.com",
                                properties: SE,
                                headers: SE
                            },
                            type: $l
                        }, {
                            conditions: [{
                                [xE]: xS1,
                                [yE]: [kS1, "aws-cn"]
                            }, xiA, yiA],
                            endpoint: {
                                url: "https://{Region}.signin.amazonaws.cn",
                                properties: SE,
                                headers: SE
                            },
                            type: $l
                        }, {
                            conditions: [{
                                [xE]: xS1,
                                [yE]: [kS1, "aws-us-gov"]
                            }, xiA, yiA],
                            endpoint: {
                                url: "https://{Region}.signin.amazonaws-us-gov.com",
                                properties: SE,
                                headers: SE
                            },
                            type: $l
                        }, {
                            conditions: [yS1, vS1],
                            rules: [{
                                conditions: [{
                                    [xE]: CAA,
                                    [yE]: [xOQ, fOQ]
                                }, hOQ],
                                rules: [{
                                    endpoint: {
                                        url: "https://signin-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                        properties: SE,
                                        headers: SE
                                    },
                                    type: $l
                                }],
                                type: Tj
                            }, {
                                error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                                type: t7A
                            }],
                            type: Tj
                        }, {
                            conditions: [yS1, yiA],
                            rules: [{
                                conditions: [{
                                    [xE]: CAA,
                                    [yE]: [fOQ, xOQ]
                                }],
                                rules: [{
                                    endpoint: {
                                        url: "https://signin-fips.{Region}.{PartitionResult#dnsSuffix}",
                                        properties: SE,
                                        headers: SE
                                    },
                                    type: $l
                                }],
                                type: Tj
                            }, {
                                error: "FIPS is enabled but this partition does not support FIPS",
                                type: t7A
                            }],
                            type: Tj
                        }, {
                            conditions: [xiA, vS1],
                            rules: [{
                                conditions: [hOQ],
                                rules: [{
                                    endpoint: {
                                        url: "https://signin.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                        properties: SE,
                                        headers: SE
                                    },
                                    type: $l
                                }],
                                type: Tj
                            }, {
                                error: "DualStack is enabled but this partition does not support DualStack",
                                type: t7A
                            }],
                            type: Tj
                        }, {
                            endpoint: {
                                url: "https://signin.{Region}.{PartitionResult#dnsSuffix}",
                                properties: SE,
                                headers: SE
                            },
                            type: $l
                        }],
                        type: Tj
                    }],
                    type: Tj
                }, {
                    error: "Invalid Configuration: Missing Region",
                    type: t7A
                }],
                type: Tj
            }]
        };
    mOQ.ruleSet = NX6
});
