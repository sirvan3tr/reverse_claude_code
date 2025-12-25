var bLQ = U((vLQ) => {
    Object.defineProperty(vLQ, "__esModule", {
        value: !0
    });
    vLQ.ruleSet = void 0;
    var PLQ = "required",
        oO = "fn",
        rO = "argv",
        o7A = "ref",
        wLQ = !0,
        qLQ = "isSet",
        CUA = "booleanEquals",
        n7A = "error",
        a7A = "endpoint",
        uh = "tree",
        zS1 = "PartitionResult",
        CS1 = "getAttr",
        NLQ = {
            [PLQ]: !1,
            type: "string"
        },
        LLQ = {
            [PLQ]: !0,
            default: !1,
            type: "boolean"
        },
        OLQ = {
            [o7A]: "Endpoint"
        },
        SLQ = {
            [oO]: CUA,
            [rO]: [{
                [o7A]: "UseFIPS"
            }, !0]
        },
        xLQ = {
            [oO]: CUA,
            [rO]: [{
                [o7A]: "UseDualStack"
            }, !0]
        },
        aO = {},
        MLQ = {
            [oO]: CS1,
            [rO]: [{
                [o7A]: zS1
            }, "supportsFIPS"]
        },
        yLQ = {
            [o7A]: zS1
        },
        RLQ = {
            [oO]: CUA,
            [rO]: [!0, {
                [oO]: CS1,
                [rO]: [yLQ, "supportsDualStack"]
            }]
        },
        _LQ = [SLQ],
        jLQ = [xLQ],
        TLQ = [{
            [o7A]: "Region"
        }],
        PZ6 = {
            version: "1.0",
            parameters: {
                Region: NLQ,
                UseDualStack: LLQ,
                UseFIPS: LLQ,
                Endpoint: NLQ
            },
            rules: [{
                conditions: [{
                    [oO]: qLQ,
                    [rO]: [OLQ]
                }],
                rules: [{
                    conditions: _LQ,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: n7A
                }, {
                    conditions: jLQ,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: n7A
                }, {
                    endpoint: {
                        url: OLQ,
                        properties: aO,
                        headers: aO
                    },
                    type: a7A
                }],
                type: uh
            }, {
                conditions: [{
                    [oO]: qLQ,
                    [rO]: TLQ
                }],
                rules: [{
                    conditions: [{
                        [oO]: "aws.partition",
                        [rO]: TLQ,
                        assign: zS1
                    }],
                    rules: [{
                        conditions: [SLQ, xLQ],
                        rules: [{
                            conditions: [{
                                [oO]: CUA,
                                [rO]: [wLQ, MLQ]
                            }, RLQ],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: aO,
                                    headers: aO
                                },
                                type: a7A
                            }],
                            type: uh
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: n7A
                        }],
                        type: uh
                    }, {
                        conditions: _LQ,
                        rules: [{
                            conditions: [{
                                [oO]: CUA,
                                [rO]: [MLQ, wLQ]
                            }],
                            rules: [{
                                conditions: [{
                                    [oO]: "stringEquals",
                                    [rO]: [{
                                        [oO]: CS1,
                                        [rO]: [yLQ, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://portal.sso.{Region}.amazonaws.com",
                                    properties: aO,
                                    headers: aO
                                },
                                type: a7A
                            }, {
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: aO,
                                    headers: aO
                                },
                                type: a7A
                            }],
                            type: uh
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: n7A
                        }],
                        type: uh
                    }, {
                        conditions: jLQ,
                        rules: [{
                            conditions: [RLQ],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: aO,
                                    headers: aO
                                },
                                type: a7A
                            }],
                            type: uh
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: n7A
                        }],
                        type: uh
                    }, {
                        endpoint: {
                            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
                            properties: aO,
                            headers: aO
                        },
                        type: a7A
                    }],
                    type: uh
                }],
                type: uh
            }, {
                error: "Invalid Configuration: Missing Region",
                type: n7A
            }]
        };
    vLQ.ruleSet = PZ6
});
