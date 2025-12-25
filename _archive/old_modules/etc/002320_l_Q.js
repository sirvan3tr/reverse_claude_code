var l_Q = U((p_Q) => {
    Object.defineProperty(p_Q, "__esModule", {
        value: !0
    });
    p_Q.ruleSet = void 0;
    var u_Q = "required",
        Cy = "fn",
        $y = "argv",
        GGA = "ref",
        P_Q = !0,
        S_Q = "isSet",
        SUA = "booleanEquals",
        BGA = "error",
        PUA = "endpoint",
        zC = "tree",
        wx1 = "PartitionResult",
        x_Q = {
            [u_Q]: !1,
            type: "string"
        },
        y_Q = {
            [u_Q]: !0,
            default: !1,
            type: "boolean"
        },
        v_Q = {
            [GGA]: "Endpoint"
        },
        m_Q = {
            [Cy]: SUA,
            [$y]: [{
                [GGA]: "UseFIPS"
            }, !0]
        },
        d_Q = {
            [Cy]: SUA,
            [$y]: [{
                [GGA]: "UseDualStack"
            }, !0]
        },
        zy = {},
        k_Q = {
            [Cy]: "getAttr",
            [$y]: [{
                [GGA]: wx1
            }, "supportsFIPS"]
        },
        b_Q = {
            [Cy]: SUA,
            [$y]: [!0, {
                [Cy]: "getAttr",
                [$y]: [{
                    [GGA]: wx1
                }, "supportsDualStack"]
            }]
        },
        f_Q = [m_Q],
        h_Q = [d_Q],
        g_Q = [{
            [GGA]: "Region"
        }],
        LH6 = {
            version: "1.0",
            parameters: {
                Region: x_Q,
                UseDualStack: y_Q,
                UseFIPS: y_Q,
                Endpoint: x_Q
            },
            rules: [{
                conditions: [{
                    [Cy]: S_Q,
                    [$y]: [v_Q]
                }],
                rules: [{
                    conditions: f_Q,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: BGA
                }, {
                    rules: [{
                        conditions: h_Q,
                        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                        type: BGA
                    }, {
                        endpoint: {
                            url: v_Q,
                            properties: zy,
                            headers: zy
                        },
                        type: PUA
                    }],
                    type: zC
                }],
                type: zC
            }, {
                rules: [{
                    conditions: [{
                        [Cy]: S_Q,
                        [$y]: g_Q
                    }],
                    rules: [{
                        conditions: [{
                            [Cy]: "aws.partition",
                            [$y]: g_Q,
                            assign: wx1
                        }],
                        rules: [{
                            conditions: [m_Q, d_Q],
                            rules: [{
                                conditions: [{
                                    [Cy]: SUA,
                                    [$y]: [P_Q, k_Q]
                                }, b_Q],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                            properties: zy,
                                            headers: zy
                                        },
                                        type: PUA
                                    }],
                                    type: zC
                                }],
                                type: zC
                            }, {
                                error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                                type: BGA
                            }],
                            type: zC
                        }, {
                            conditions: f_Q,
                            rules: [{
                                conditions: [{
                                    [Cy]: SUA,
                                    [$y]: [k_Q, P_Q]
                                }],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-fips.{Region}.{PartitionResult#dnsSuffix}",
                                            properties: zy,
                                            headers: zy
                                        },
                                        type: PUA
                                    }],
                                    type: zC
                                }],
                                type: zC
                            }, {
                                error: "FIPS is enabled but this partition does not support FIPS",
                                type: BGA
                            }],
                            type: zC
                        }, {
                            conditions: h_Q,
                            rules: [{
                                conditions: [b_Q],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                            properties: zy,
                                            headers: zy
                                        },
                                        type: PUA
                                    }],
                                    type: zC
                                }],
                                type: zC
                            }, {
                                error: "DualStack is enabled but this partition does not support DualStack",
                                type: BGA
                            }],
                            type: zC
                        }, {
                            rules: [{
                                endpoint: {
                                    url: "https://bedrock.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: zy,
                                    headers: zy
                                },
                                type: PUA
                            }],
                            type: zC
                        }],
                        type: zC
                    }],
                    type: zC
                }, {
                    error: "Invalid Configuration: Missing Region",
                    type: BGA
                }],
                type: zC
            }]
        };
    p_Q.ruleSet = LH6
});
