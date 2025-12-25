var tqQ = U((rqQ) => {
    Object.defineProperty(rqQ, "__esModule", {
        value: !0
    });
    rqQ.ruleSet = void 0;
    var iqQ = "required",
        iO = "fn",
        nO = "argv",
        c7A = "ref",
        bqQ = !0,
        fqQ = "isSet",
        VUA = "booleanEquals",
        d7A = "error",
        p7A = "endpoint",
        hh = "tree",
        dP1 = "PartitionResult",
        pP1 = "getAttr",
        hqQ = {
            [iqQ]: !1,
            type: "string"
        },
        gqQ = {
            [iqQ]: !0,
            default: !1,
            type: "boolean"
        },
        uqQ = {
            [c7A]: "Endpoint"
        },
        nqQ = {
            [iO]: VUA,
            [nO]: [{
                [c7A]: "UseFIPS"
            }, !0]
        },
        aqQ = {
            [iO]: VUA,
            [nO]: [{
                [c7A]: "UseDualStack"
            }, !0]
        },
        lO = {},
        mqQ = {
            [iO]: pP1,
            [nO]: [{
                [c7A]: dP1
            }, "supportsFIPS"]
        },
        oqQ = {
            [c7A]: dP1
        },
        dqQ = {
            [iO]: VUA,
            [nO]: [!0, {
                [iO]: pP1,
                [nO]: [oqQ, "supportsDualStack"]
            }]
        },
        pqQ = [nqQ],
        cqQ = [aqQ],
        lqQ = [{
            [c7A]: "Region"
        }],
        F36 = {
            version: "1.0",
            parameters: {
                Region: hqQ,
                UseDualStack: gqQ,
                UseFIPS: gqQ,
                Endpoint: hqQ
            },
            rules: [{
                conditions: [{
                    [iO]: fqQ,
                    [nO]: [uqQ]
                }],
                rules: [{
                    conditions: pqQ,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: d7A
                }, {
                    conditions: cqQ,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: d7A
                }, {
                    endpoint: {
                        url: uqQ,
                        properties: lO,
                        headers: lO
                    },
                    type: p7A
                }],
                type: hh
            }, {
                conditions: [{
                    [iO]: fqQ,
                    [nO]: lqQ
                }],
                rules: [{
                    conditions: [{
                        [iO]: "aws.partition",
                        [nO]: lqQ,
                        assign: dP1
                    }],
                    rules: [{
                        conditions: [nqQ, aqQ],
                        rules: [{
                            conditions: [{
                                [iO]: VUA,
                                [nO]: [bqQ, mqQ]
                            }, dqQ],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: lO,
                                    headers: lO
                                },
                                type: p7A
                            }],
                            type: hh
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: d7A
                        }],
                        type: hh
                    }, {
                        conditions: pqQ,
                        rules: [{
                            conditions: [{
                                [iO]: VUA,
                                [nO]: [mqQ, bqQ]
                            }],
                            rules: [{
                                conditions: [{
                                    [iO]: "stringEquals",
                                    [nO]: [{
                                        [iO]: pP1,
                                        [nO]: [oqQ, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://oidc.{Region}.amazonaws.com",
                                    properties: lO,
                                    headers: lO
                                },
                                type: p7A
                            }, {
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: lO,
                                    headers: lO
                                },
                                type: p7A
                            }],
                            type: hh
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: d7A
                        }],
                        type: hh
                    }, {
                        conditions: cqQ,
                        rules: [{
                            conditions: [dqQ],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: lO,
                                    headers: lO
                                },
                                type: p7A
                            }],
                            type: hh
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: d7A
                        }],
                        type: hh
                    }, {
                        endpoint: {
                            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
                            properties: lO,
                            headers: lO
                        },
                        type: p7A
                    }],
                    type: hh
                }],
                type: hh
            }, {
                error: "Invalid Configuration: Missing Region",
                type: d7A
            }]
        };
    rqQ.ruleSet = F36
});
