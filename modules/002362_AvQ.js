var AvQ = U((tyQ) => {
    Object.defineProperty(tyQ, "__esModule", {
        value: !0
    });
    tyQ.ruleSet = void 0;
    var oyQ = "required",
        Oy = "fn",
        My = "argv",
        zGA = "ref",
        gyQ = !0,
        uyQ = "isSet",
        QwA = "booleanEquals",
        EGA = "error",
        AwA = "endpoint",
        CC = "tree",
        sk1 = "PartitionResult",
        myQ = {
            [oyQ]: !1,
            type: "string"
        },
        dyQ = {
            [oyQ]: !0,
            default: !1,
            type: "boolean"
        },
        pyQ = {
            [zGA]: "Endpoint"
        },
        ryQ = {
            [Oy]: QwA,
            [My]: [{
                [zGA]: "UseFIPS"
            }, !0]
        },
        syQ = {
            [Oy]: QwA,
            [My]: [{
                [zGA]: "UseDualStack"
            }, !0]
        },
        Ly = {},
        cyQ = {
            [Oy]: "getAttr",
            [My]: [{
                [zGA]: sk1
            }, "supportsFIPS"]
        },
        lyQ = {
            [Oy]: QwA,
            [My]: [!0, {
                [Oy]: "getAttr",
                [My]: [{
                    [zGA]: sk1
                }, "supportsDualStack"]
            }]
        },
        iyQ = [ryQ],
        nyQ = [syQ],
        ayQ = [{
            [zGA]: "Region"
        }],
        ms6 = {
            version: "1.0",
            parameters: {
                Region: myQ,
                UseDualStack: dyQ,
                UseFIPS: dyQ,
                Endpoint: myQ
            },
            rules: [{
                conditions: [{
                    [Oy]: uyQ,
                    [My]: [pyQ]
                }],
                rules: [{
                    conditions: iyQ,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: EGA
                }, {
                    rules: [{
                        conditions: nyQ,
                        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                        type: EGA
                    }, {
                        endpoint: {
                            url: pyQ,
                            properties: Ly,
                            headers: Ly
                        },
                        type: AwA
                    }],
                    type: CC
                }],
                type: CC
            }, {
                rules: [{
                    conditions: [{
                        [Oy]: uyQ,
                        [My]: ayQ
                    }],
                    rules: [{
                        conditions: [{
                            [Oy]: "aws.partition",
                            [My]: ayQ,
                            assign: sk1
                        }],
                        rules: [{
                            conditions: [ryQ, syQ],
                            rules: [{
                                conditions: [{
                                    [Oy]: QwA,
                                    [My]: [gyQ, cyQ]
                                }, lyQ],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-runtime-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                            properties: Ly,
                                            headers: Ly
                                        },
                                        type: AwA
                                    }],
                                    type: CC
                                }],
                                type: CC
                            }, {
                                error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                                type: EGA
                            }],
                            type: CC
                        }, {
                            conditions: iyQ,
                            rules: [{
                                conditions: [{
                                    [Oy]: QwA,
                                    [My]: [cyQ, gyQ]
                                }],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-runtime-fips.{Region}.{PartitionResult#dnsSuffix}",
                                            properties: Ly,
                                            headers: Ly
                                        },
                                        type: AwA
                                    }],
                                    type: CC
                                }],
                                type: CC
                            }, {
                                error: "FIPS is enabled but this partition does not support FIPS",
                                type: EGA
                            }],
                            type: CC
                        }, {
                            conditions: nyQ,
                            rules: [{
                                conditions: [lyQ],
                                rules: [{
                                    rules: [{
                                        endpoint: {
                                            url: "https://bedrock-runtime.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                            properties: Ly,
                                            headers: Ly
                                        },
                                        type: AwA
                                    }],
                                    type: CC
                                }],
                                type: CC
                            }, {
                                error: "DualStack is enabled but this partition does not support DualStack",
                                type: EGA
                            }],
                            type: CC
                        }, {
                            rules: [{
                                endpoint: {
                                    url: "https://bedrock-runtime.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: Ly,
                                    headers: Ly
                                },
                                type: AwA
                            }],
                            type: CC
                        }],
                        type: CC
                    }],
                    type: CC
                }, {
                    error: "Invalid Configuration: Missing Region",
                    type: EGA
                }],
                type: CC
            }]
        };
    tyQ.ruleSet = ms6
});
