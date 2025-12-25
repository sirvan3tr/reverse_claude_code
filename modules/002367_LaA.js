var LaA = U((db1) => {
    var yvQ = gSQ(),
        wvQ = wh(),
        _t6 = qh(),
        jt6 = Nh(),
        qvQ = Wy(),
        vvQ = XyQ(),
        Tt6 = AW(),
        onA = bG(),
        SU = vJ(),
        Pt6 = IyQ(),
        St6 = xh(),
        yj = Lj(),
        NvQ = rD(),
        QF = sUA(),
        LvQ = ik1(),
        xt6 = EvQ(),
        OvQ = Oj(),
        MvQ = UvQ(),
        yt6 = (A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "bedrock"
            })
        },
        Ry = {
            UseFIPS: {
                type: "builtInParams",
                name: "useFipsEndpoint"
            },
            Endpoint: {
                type: "builtInParams",
                name: "endpoint"
            },
            Region: {
                type: "builtInParams",
                name: "region"
            },
            UseDualStack: {
                type: "builtInParams",
                name: "useDualstackEndpoint"
            }
        },
        vt6 = (A) => {
            let {
                httpAuthSchemes: Q,
                httpAuthSchemeProvider: B,
                credentials: G,
                token: Z
            } = A;
            return {
                setHttpAuthScheme(Y) {
                    let J = Q.findIndex((X) => X.schemeId === Y.schemeId);
                    if (J === -1) Q.push(Y);
                    else Q.splice(J, 1, Y)
                },
                httpAuthSchemes() {
                    return Q
                },
                setHttpAuthSchemeProvider(Y) {
                    B = Y
                },
                httpAuthSchemeProvider() {
                    return B
                },
                setCredentials(Y) {
                    G = Y
                },
                credentials() {
                    return G
                },
                setToken(Y) {
                    Z = Y
                },
                token() {
                    return Z
                }
            }
        },
        kt6 = (A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials(),
                token: A.token()
            }
        },
        bt6 = (A, Q) => {
            let B = Object.assign(OvQ.getAwsRegionExtensionConfiguration(A), QF.getDefaultExtensionConfiguration(A), MvQ.getHttpHandlerExtensionConfiguration(A), vt6(A));
            return Q.forEach((G) => G.configure(B)), Object.assign(A, OvQ.resolveAwsRegionExtensionConfiguration(B), QF.resolveDefaultRuntimeConfig(B), MvQ.resolveHttpHandlerRuntimeConfig(B), kt6(B))
        };
    class snA extends QF.Client {
        config;
        constructor(...[A]) {
            let Q = xt6.getRuntimeConfig(A || {});
            super(Q);
            this.initConfig = Q;
            let B = yt6(Q),
                G = qvQ.resolveUserAgentConfig(B),
                Z = NvQ.resolveRetryConfig(G),
                Y = Tt6.resolveRegionConfig(Z),
                J = wvQ.resolveHostHeaderConfig(Y),
                X = yj.resolveEndpointConfig(J),
                I = Pt6.resolveEventStreamSerdeConfig(X),
                W = LvQ.resolveHttpAuthSchemeConfig(I),
                K = yvQ.resolveEventStreamConfig(W),
                V = vvQ.resolveWebSocketConfig(K),
                H = bt6(V, A?.extensions || []);
            this.config = H, this.middlewareStack.use(SU.getSchemaSerdePlugin(this.config)), this.middlewareStack.use(qvQ.getUserAgentPlugin(this.config)), this.middlewareStack.use(NvQ.getRetryPlugin(this.config)), this.middlewareStack.use(St6.getContentLengthPlugin(this.config)), this.middlewareStack.use(wvQ.getHostHeaderPlugin(this.config)), this.middlewareStack.use(_t6.getLoggerPlugin(this.config)), this.middlewareStack.use(jt6.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(onA.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: LvQ.defaultBedrockRuntimeHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (D) => new onA.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": D.credentials,
                    "smithy.api#httpBearerAuth": D.token
                })
            })), this.middlewareStack.use(onA.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    var xU = class A extends QF.ServiceException {
            constructor(Q) {
                super(Q);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        kvQ = class A extends xU {
            name = "AccessDeniedException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "AccessDeniedException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        bvQ = class A extends xU {
            name = "InternalServerException";
            $fault = "server";
            constructor(Q) {
                super({
                    name: "InternalServerException",
                    $fault: "server",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        fvQ = class A extends xU {
            name = "ThrottlingException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ThrottlingException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        hvQ = class A extends xU {
            name = "ValidationException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ValidationException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        gvQ = class A extends xU {
            name = "ConflictException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ConflictException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        uvQ = class A extends xU {
            name = "ResourceNotFoundException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ResourceNotFoundException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        mvQ = class A extends xU {
            name = "ServiceQuotaExceededException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ServiceQuotaExceededException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        dvQ = class A extends xU {
            name = "ServiceUnavailableException";
            $fault = "server";
            constructor(Q) {
                super({
                    name: "ServiceUnavailableException",
                    $fault: "server",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        pvQ = class A extends xU {
            name = "ModelErrorException";
            $fault = "client";
            originalStatusCode;
            resourceName;
            constructor(Q) {
                super({
                    name: "ModelErrorException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.originalStatusCode = Q.originalStatusCode, this.resourceName = Q.resourceName
            }
        },
        cvQ = class A extends xU {
            name = "ModelNotReadyException";
            $fault = "client";
            $retryable = {};
            constructor(Q) {
                super({
                    name: "ModelNotReadyException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        lvQ = class A extends xU {
            name = "ModelTimeoutException";
            $fault = "client";
            constructor(Q) {
                super({
                    name: "ModelTimeoutException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        ivQ = class A extends xU {
            name = "ModelStreamErrorException";
            $fault = "client";
            originalStatusCode;
            originalMessage;
            constructor(Q) {
                super({
                    name: "ModelStreamErrorException",
                    $fault: "client",
                    ...Q
                });
                Object.setPrototypeOf(this, A.prototype), this.originalStatusCode = Q.originalStatusCode, this.originalMessage = Q.originalMessage
            }
        },
        ft6 = "Accept",
        ht6 = "AccessDeniedException",
        gt6 = "ApplyGuardrail",
        ut6 = "ApplyGuardrailRequest",
        mt6 = "ApplyGuardrailResponse",
        dt6 = "AsyncInvokeMessage",
        pt6 = "AsyncInvokeOutputDataConfig",
        ct6 = "AsyncInvokeSummary",
        lt6 = "AsyncInvokeS3OutputDataConfig",
        it6 = "AsyncInvokeSummaries",
        nt6 = "AnyToolChoice",
        at6 = "AutoToolChoice",
        ot6 = "Body",
        rt6 = "BidirectionalInputPayloadPart",
        st6 = "BidirectionalOutputPayloadPart",
        tt6 = "Citation",
        et6 = "ContentBlocks",
        Ae6 = "ContentBlockDelta",
        Qe6 = "ContentBlockDeltaEvent",
        Be6 = "ContentBlockStart",
        Ge6 = "ContentBlockStartEvent",
        Ze6 = "ContentBlockStopEvent",
        Ye6 = "ContentBlock",
        Je6 = "CitationsConfig",
        Xe6 = "CitationsContentBlock",
        Ie6 = "CitationsDelta",
        We6 = "ConflictException",
        Ke6 = "CitationGeneratedContent",
        Ve6 = "CitationGeneratedContentList",
        He6 = "CitationLocation",
        De6 = "ConverseMetrics",
        Fe6 = "ConverseOutput",
        Ee6 = "CachePointBlock",
        ze6 = "ConverseRequest",
        Ce6 = "ConverseResponse",
        $e6 = "ConverseStream",
        Ue6 = "CitationSourceContent",
        we6 = "CitationSourceContentDelta",
        qe6 = "CitationSourceContentList",
        Ne6 = "CitationSourceContentListDelta",
        Le6 = "ConverseStreamMetrics",
        Oe6 = "ConverseStreamMetadataEvent",
        Me6 = "ConverseStreamOutput",
        Re6 = "ConverseStreamRequest",
        _e6 = "ConverseStreamResponse",
        je6 = "ConverseStreamTrace",
        Te6 = "ConverseTrace",
        Pe6 = "CountTokensInput",
        Se6 = "ConverseTokensRequest",
        xe6 = "CountTokensRequest",
        ye6 = "CountTokensResponse",
        Qb1 = "Content-Type",
        ve6 = "CountTokens",
        ke6 = "Citations",
        be6 = "Converse",
        fe6 = "DocumentBlock",
        he6 = "DocumentContentBlocks",
        ge6 = "DocumentContentBlock",
        ue6 = "DocumentCharLocation",
        me6 = "DocumentChunkLocation",
        de6 = "DocumentPageLocation",
        pe6 = "DocumentSource",
        ce6 = "GuardrailAssessment",
        le6 = "GetAsyncInvoke",
        ie6 = "GetAsyncInvokeRequest",
        ne6 = "GetAsyncInvokeResponse",
        ae6 = "GuardrailAssessmentList",
        oe6 = "GuardrailAssessmentListMap",
        re6 = "GuardrailAssessmentMap",
        se6 = "GuardrailAutomatedReasoningDifferenceScenarioList",
        te6 = "GuardrailAutomatedReasoningFinding",
        ee6 = "GuardrailAutomatedReasoningFindingList",
        AA8 = "GuardrailAutomatedReasoningImpossibleFinding",
        QA8 = "GuardrailAutomatedReasoningInvalidFinding",
        BA8 = "GuardrailAutomatedReasoningInputTextReference",
        GA8 = "GuardrailAutomatedReasoningInputTextReferenceList",
        ZA8 = "GuardrailAutomatedReasoningLogicWarning",
        YA8 = "GuardrailAutomatedReasoningNoTranslationsFinding",
        JA8 = "GuardrailAutomatedReasoningPolicyAssessment",
        XA8 = "GuardrailAutomatedReasoningRule",
        IA8 = "GuardrailAutomatedReasoningRuleList",
        WA8 = "GuardrailAutomatedReasoningScenario",
        KA8 = "GuardrailAutomatedReasoningSatisfiableFinding",
        VA8 = "GuardrailAutomatedReasoningStatementList",
        HA8 = "GuardrailAutomatedReasoningStatementLogicContent",
        DA8 = "GuardrailAutomatedReasoningStatementNaturalLanguageContent",
        FA8 = "GuardrailAutomatedReasoningStatement",
        EA8 = "GuardrailAutomatedReasoningTranslation",
        zA8 = "GuardrailAutomatedReasoningTranslationAmbiguousFinding",
        CA8 = "GuardrailAutomatedReasoningTooComplexFinding",
        $A8 = "GuardrailAutomatedReasoningTranslationList",
        UA8 = "GuardrailAutomatedReasoningTranslationOption",
        wA8 = "GuardrailAutomatedReasoningTranslationOptionList",
        qA8 = "GuardrailAutomatedReasoningValidFinding",
        NA8 = "GuardrailConfiguration",
        LA8 = "GuardrailContentBlock",
        OA8 = "GuardrailContentBlockList",
        MA8 = "GuardrailConverseContentBlock",
        RA8 = "GuardrailContentFilter",
        _A8 = "GuardrailContentFilterList",
        jA8 = "GuardrailContextualGroundingFilter",
        TA8 = "GuardrailContextualGroundingFilters",
        PA8 = "GuardrailContextualGroundingPolicyAssessment",
        SA8 = "GuardrailConverseImageBlock",
        xA8 = "GuardrailConverseImageSource",
        yA8 = "GuardrailContentPolicyAssessment",
        vA8 = "GuardrailConverseTextBlock",
        kA8 = "GuardrailCustomWord",
        bA8 = "GuardrailCustomWordList",
        fA8 = "GuardrailCoverage",
        hA8 = "GuardrailImageBlock",
        gA8 = "GuardrailImageCoverage",
        uA8 = "GuardrailInvocationMetrics",
        mA8 = "GuardrailImageSource",
        dA8 = "GuardrailManagedWord",
        pA8 = "GuardrailManagedWordList",
        cA8 = "GuardrailOutputContent",
        lA8 = "GuardrailOutputContentList",
        iA8 = "GuardrailPiiEntityFilter",
        nA8 = "GuardrailPiiEntityFilterList",
        aA8 = "GuardrailRegexFilter",
        oA8 = "GuardrailRegexFilterList",
        rA8 = "GuardrailStreamConfiguration",
        sA8 = "GuardrailSensitiveInformationPolicyAssessment",
        tA8 = "GuardrailTopic",
        eA8 = "GuardrailTraceAssessment",
        A18 = "GuardrailTextBlock",
        Q18 = "GuardrailTextCharactersCoverage",
        B18 = "GuardrailTopicList",
        G18 = "GuardrailTopicPolicyAssessment",
        Z18 = "GuardrailUsage",
        Y18 = "GuardrailWordPolicyAssessment",
        J18 = "ImageBlock",
        X18 = "InferenceConfiguration",
        I18 = "InvokeModel",
        W18 = "InvokeModelRequest",
        K18 = "InvokeModelResponse",
        V18 = "InvokeModelTokensRequest",
        H18 = "InvokeModelWithBidirectionalStream",
        D18 = "InvokeModelWithBidirectionalStreamInput",
        F18 = "InvokeModelWithBidirectionalStreamOutput",
        E18 = "InvokeModelWithBidirectionalStreamRequest",
        z18 = "InvokeModelWithBidirectionalStreamResponse",
        C18 = "InvokeModelWithResponseStream",
        $18 = "InvokeModelWithResponseStreamRequest",
        U18 = "InvokeModelWithResponseStreamResponse",
        w18 = "ImageSource",
        q18 = "InternalServerException",
        N18 = "ListAsyncInvokes",
        L18 = "ListAsyncInvokesRequest",
        O18 = "ListAsyncInvokesResponse",
        M18 = "Message",
        R18 = "ModelErrorException",
        _18 = "ModelInputPayload",
        j18 = "ModelNotReadyException",
        T18 = "MessageStartEvent",
        P18 = "ModelStreamErrorException",
        S18 = "MessageStopEvent",
        x18 = "ModelTimeoutException",
        y18 = "Messages",
        v18 = "PartBody",
        k18 = "PerformanceConfiguration",
        b18 = "PayloadPart",
        f18 = "PromptRouterTrace",
        h18 = "PromptVariableMap",
        g18 = "PromptVariableValues",
        u18 = "ReasoningContentBlock",
        m18 = "ReasoningContentBlockDelta",
        d18 = "RequestMetadata",
        p18 = "ResourceNotFoundException",
        c18 = "ResponseStream",
        l18 = "ReasoningTextBlock",
        i18 = "StartAsyncInvoke",
        n18 = "StartAsyncInvokeRequest",
        a18 = "StartAsyncInvokeResponse",
        o18 = "SystemContentBlocks",
        r18 = "SystemContentBlock",
        s18 = "S3Location",
        t18 = "ServiceQuotaExceededException",
        e18 = "SearchResultBlock",
        A08 = "SearchResultContentBlock",
        Q08 = "SearchResultContentBlocks",
        B08 = "SearchResultLocation",
        G08 = "ServiceTier",
        Z08 = "SpecificToolChoice",
        Y08 = "SystemTool",
        J08 = "ServiceUnavailableException",
        X08 = "Tag",
        I08 = "ToolConfiguration",
        W08 = "ToolChoice",
        K08 = "ThrottlingException",
        V08 = "ToolInputSchema",
        H08 = "TagList",
        D08 = "ToolResultBlock",
        F08 = "ToolResultBlocksDelta",
        E08 = "ToolResultBlockDelta",
        z08 = "ToolResultBlockStart",
        C08 = "ToolResultContentBlocks",
        $08 = "ToolResultContentBlock",
        U08 = "ToolSpecification",
        w08 = "TokenUsage",
        q08 = "ToolUseBlock",
        N08 = "ToolUseBlockDelta",
        L08 = "ToolUseBlockStart",
        O08 = "Tools",
        M08 = "Tool",
        R08 = "VideoBlock",
        _08 = "ValidationException",
        j08 = "VideoSource",
        T08 = "WebLocation",
        P08 = "X-Amzn-Bedrock-Accept",
        S08 = "X-Amzn-Bedrock-Content-Type",
        nvQ = "X-Amzn-Bedrock-GuardrailIdentifier",
        avQ = "X-Amzn-Bedrock-GuardrailVersion",
        tnA = "X-Amzn-Bedrock-PerformanceConfig-Latency",
        enA = "X-Amzn-Bedrock-Service-Tier",
        ovQ = "X-Amzn-Bedrock-Trace",
        yl = "action",
        x08 = "asyncInvokeSummaries",
        Bb1 = "additionalModelRequestFields",
        rvQ = "additionalModelResponseFieldPaths",
        svQ = "additionalModelResponseFields",
        tvQ = "actionReason",
        y08 = "automatedReasoningPolicy",
        v08 = "automatedReasoningPolicyUnits",
        k08 = "automatedReasoningPolicies",
        evQ = "accept",
        b08 = "any",
        f08 = "assessments",
        h08 = "auto",
        vl = "bytes",
        AkQ = "bucketOwner",
        fAA = "body",
        _y = "client",
        g08 = "contentBlockDelta",
        Gb1 = "contentBlockIndex",
        u08 = "contentBlockStart",
        m08 = "contentBlockStop",
        d08 = "citationsContent",
        p08 = "claimsFalseScenario",
        c08 = "contextualGroundingPolicy",
        l08 = "contextualGroundingPolicyUnits",
        i08 = "contentPolicy",
        n08 = "contentPolicyImageUnits",
        a08 = "contentPolicyUnits",
        Zb1 = "cachePoint",
        QkQ = "contradictingRules",
        o08 = "cacheReadInputTokens",
        Yb1 = "clientRequestToken",
        AaA = "contentType",
        BkQ = "claimsTrueScenario",
        r08 = "customWords",
        s08 = "cacheWriteInputTokens",
        Jb1 = "chunk",
        Xb1 = "citations",
        t08 = "citation",
        GkQ = "claims",
        CGA = "content",
        e08 = "context",
        ZkQ = "confidence",
        AQ8 = "converse",
        QQ8 = "delta",
        BQ8 = "documentChar",
        GQ8 = "documentChunk",
        Ib1 = "documentIndex",
        ZQ8 = "documentPage",
        YQ8 = "differenceScenarios",
        hAA = "detected",
        JQ8 = "description",
        XQ8 = "domain",
        YkQ = "document",
        ZM = "error",
        JkQ = "endTime",
        IQ8 = "enabled",
        QaA = "end",
        GwA = "format",
        XkQ = "failureMessage",
        WQ8 = "filterStrength",
        KQ8 = "findings",
        IkQ = "filters",
        WkQ = "guardrail",
        KkQ = "guardrailCoverage",
        VkQ = "guardrailConfig",
        HkQ = "guardContent",
        ZwA = "guardrailIdentifier",
        VQ8 = "guardrailProcessingLatency",
        YwA = "guardrailVersion",
        DkQ = "guarded",
        jy = "http",
        YM = "httpError",
        FK = "httpHeader",
        bAA = "httpQuery",
        Wb1 = "input",
        BaA = "invocationArn",
        HQ8 = "inputAssessment",
        FkQ = "inferenceConfig",
        DQ8 = "invocationMetrics",
        FQ8 = "invokedModelId",
        EQ8 = "invokeModel",
        zQ8 = "inputSchema",
        Kb1 = "internalServerException",
        EkQ = "inputTokens",
        CQ8 = "identifier",
        $Q8 = "images",
        GaA = "image",
        UQ8 = "impossible",
        wQ8 = "invalid",
        zkQ = "json",
        qQ8 = "key",
        NQ8 = "kmsKeyId",
        CkQ = "location",
        $kQ = "latencyMs",
        UkQ = "lastModifiedTime",
        ZaA = "logicWarning",
        LQ8 = "latency",
        OQ8 = "logic",
        IN = "message",
        wkQ = "modelArn",
        gAA = "modelId",
        MQ8 = "modelInput",
        RQ8 = "modelOutput",
        RvQ = "maxResults",
        _Q8 = "messageStart",
        Vb1 = "modelStreamErrorException",
        jQ8 = "messageStop",
        TQ8 = "maxTokens",
        qkQ = "modelTimeoutException",
        PQ8 = "managedWordLists",
        YaA = "match",
        Hb1 = "messages",
        NkQ = "metrics",
        SQ8 = "metadata",
        kl = "name",
        xQ8 = "naturalLanguage",
        Ab1 = "nextToken",
        yQ8 = "noTranslations",
        vQ8 = "outputs",
        kQ8 = "outputAssessments",
        Db1 = "outputDataConfig",
        bQ8 = "originalMessage",
        fQ8 = "outputScope",
        LkQ = "originalStatusCode",
        hQ8 = "outputTokens",
        gQ8 = "options",
        uQ8 = "output",
        OkQ = "premises",
        JaA = "performanceConfig",
        XaA = "performanceConfigLatency",
        mQ8 = "piiEntities",
        MkQ = "promptRouter",
        RkQ = "promptVariables",
        dQ8 = "policyVersionArn",
        _kQ = "qualifiers",
        pQ8 = "regex",
        jkQ = "reasoningContent",
        TkQ = "redactedContent",
        PkQ = "requestMetadata",
        cQ8 = "resourceName",
        lQ8 = "reasoningText",
        iQ8 = "regexes",
        SkQ = "role",
        ih = "source",
        _vQ = "sortBy",
        xkQ = "sourceContent",
        jvQ = "statusEquals",
        nQ8 = "sensitiveInformationPolicy",
        aQ8 = "sensitiveInformationPolicyFreeUnits",
        oQ8 = "sensitiveInformationPolicyUnits",
        Fb1 = "s3Location",
        TvQ = "sortOrder",
        rQ8 = "s3OutputDataConfig",
        sQ8 = "streamProcessingMode",
        ykQ = "stopReason",
        tQ8 = "searchResultIndex",
        eQ8 = "searchResultLocation",
        vkQ = "searchResult",
        AB8 = "supportingRules",
        QB8 = "stopSequences",
        kkQ = "submitTime",
        PvQ = "submitTimeAfter",
        SvQ = "submitTimeBefore",
        bl = "serviceTier",
        BB8 = "systemTool",
        GB8 = "s3Uri",
        Eb1 = "serviceUnavailableException",
        ZB8 = "satisfiable",
        YB8 = "score",
        bkQ = "server",
        fkQ = "signature",
        hkQ = "smithy.ts.sdk.synthetic.com.amazonaws.bedrockruntime",
        IaA = "status",
        JwA = "start",
        JB8 = "statements",
        XB8 = "stream",
        WaA = "streaming",
        zb1 = "system",
        JM = "type",
        IB8 = "translationAmbiguous",
        Cb1 = "toolConfig",
        WB8 = "textCharacters",
        KB8 = "toolChoice",
        VB8 = "tooComplex",
        $b1 = "throttlingException",
        HB8 = "topicPolicy",
        DB8 = "topicPolicyUnits",
        FB8 = "topP",
        Ub1 = "toolResult",
        EB8 = "toolSpec",
        zB8 = "totalTokens",
        wb1 = "toolUse",
        KaA = "toolUseId",
        CB8 = "tags",
        EK = "text",
        $B8 = "temperature",
        UB8 = "threshold",
        qb1 = "title",
        gkQ = "total",
        wB8 = "tools",
        qB8 = "tool",
        NB8 = "topics",
        $GA = "trace",
        VaA = "translation",
        LB8 = "translations",
        HaA = "usage",
        OB8 = "untranslatedClaims",
        MB8 = "untranslatedPremises",
        RB8 = "uri",
        _B8 = "url",
        jB8 = "value",
        Nb1 = "validationException",
        TB8 = "valid",
        ukQ = "video",
        PB8 = "web",
        SB8 = "wordPolicy",
        xB8 = "wordPolicyUnits",
        f1 = "com.amazonaws.bedrockruntime",
        mkQ = [0, f1, dt6, 8, 0],
        DaA = [0, f1, ot6, 8, 21],
        yB8 = [0, f1, HA8, 8, 0],
        dkQ = [0, f1, DA8, 8, 0],
        vB8 = [0, f1, _18, 8, 15],
        Lb1 = [0, f1, v18, 8, 21],
        kB8 = [-3, f1, ht6, {
                [ZM]: _y,
                [YM]: 403
            },
            [IN],
            [0]
        ];
    SU.TypeRegistry.for(f1).registerError(kB8, kvQ);
    var bB8 = [3, f1, nt6, 0, [],
            []
        ],
        fB8 = [3, f1, ut6, 0, [ZwA, YwA, ih, CGA, fQ8],
            [
                [0, 1],
                [0, 1], 0, [() => h98, 0], 0
            ]
        ],
        hB8 = [3, f1, mt6, 0, [HaA, yl, tvQ, vQ8, f08, KkQ],
            [() => akQ, 0, 0, () => p98, [() => BbQ, 0], () => ikQ]
        ],
        gB8 = [3, f1, lt6, 0, [GB8, NQ8, AkQ],
            [0, 0, 0]
        ],
        uB8 = [3, f1, ct6, 0, [BaA, wkQ, Yb1, IaA, XkQ, kkQ, UkQ, JkQ, Db1],
            [0, 0, 0, 0, [() => mkQ, 0], 5, 5, 5, () => Sb1]
        ],
        mB8 = [3, f1, at6, 0, [],
            []
        ],
        dB8 = [3, f1, rt6, 8, [vl],
            [
                [() => Lb1, 0]
            ]
        ],
        pB8 = [3, f1, st6, 8, [vl],
            [
                [() => Lb1, 0]
            ]
        ],
        Ob1 = [3, f1, Ee6, 0, [JM],
            [0]
        ],
        cB8 = [3, f1, tt6, 0, [qb1, ih, xkQ, CkQ],
            [0, 0, () => P98, () => YbQ]
        ],
        pkQ = [3, f1, Je6, 0, [IQ8],
            [2]
        ],
        lB8 = [3, f1, Xe6, 0, [CGA, Xb1],
            [() => j98, () => T98]
        ],
        iB8 = [3, f1, Ie6, 0, [qb1, ih, xkQ, CkQ],
            [0, 0, () => S98, () => YbQ]
        ],
        nB8 = [3, f1, we6, 0, [EK],
            [0]
        ],
        aB8 = [-3, f1, We6, {
                [ZM]: _y,
                [YM]: 400
            },
            [IN],
            [0]
        ];
    SU.TypeRegistry.for(f1).registerError(aB8, gvQ);
    var oB8 = [3, f1, Qe6, 0, [QQ8, Gb1],
            [
                [() => G48, 0], 1
            ]
        ],
        rB8 = [3, f1, Ge6, 0, [JwA, Gb1],
            [() => Z48, 1]
        ],
        sB8 = [3, f1, Ze6, 0, [Gb1],
            [1]
        ],
        tB8 = [3, f1, De6, 0, [$kQ],
            [1]
        ],
        eB8 = [3, f1, ze6, 0, [gAA, Hb1, zb1, FkQ, Cb1, VkQ, Bb1, RkQ, rvQ, PkQ, JaA, bl],
            [
                [0, 1],
                [() => Tb1, 0],
                [() => Pb1, 0], () => rkQ, () => _b1, () => _28, 15, [() => GbQ, 0], 64, [() => ZbQ, 0], () => CaA, () => $aA
            ]
        ],
        A28 = [3, f1, Ce6, 0, [uQ8, ykQ, HaA, NkQ, svQ, $GA, JaA, bl],
            [
                [() => Y48, 0], 0, () => AbQ, () => tB8, 15, [() => X28, 0], () => CaA, () => $aA
            ]
        ],
        Q28 = [3, f1, Oe6, 0, [HaA, NkQ, $GA, JaA, bl],
            [() => AbQ, () => B28, [() => Y28, 0], () => CaA, () => $aA]
        ],
        B28 = [3, f1, Le6, 0, [$kQ],
            [1]
        ],
        G28 = [3, f1, Re6, 0, [gAA, Hb1, zb1, FkQ, Cb1, VkQ, Bb1, RkQ, rvQ, PkQ, JaA, bl],
            [
                [0, 1],
                [() => Tb1, 0],
                [() => Pb1, 0], () => rkQ, () => _b1, () => p28, 15, [() => GbQ, 0], 64, [() => ZbQ, 0], () => CaA, () => $aA
            ]
        ],
        Z28 = [3, f1, _e6, 0, [XB8],
            [
                [() => J48, 16]
            ]
        ],
        Y28 = [3, f1, je6, 0, [WkQ, MkQ],
            [
                [() => nkQ, 0], () => tkQ
            ]
        ],
        J28 = [3, f1, Se6, 0, [Hb1, zb1, Cb1, Bb1],
            [
                [() => Tb1, 0],
                [() => Pb1, 0], () => _b1, 15
            ]
        ],
        X28 = [3, f1, Te6, 0, [WkQ, MkQ],
            [
                [() => nkQ, 0], () => tkQ
            ]
        ],
        I28 = [3, f1, xe6, 0, [gAA, Wb1],
            [
                [0, 1],
                [() => X48, 0]
            ]
        ],
        W28 = [3, f1, ye6, 0, [EkQ],
            [1]
        ],
        ckQ = [3, f1, fe6, 0, [GwA, kl, ih, e08, Xb1],
            [0, 0, () => W48, 0, () => pkQ]
        ],
        K28 = [3, f1, ue6, 0, [Ib1, JwA, QaA],
            [1, 1, 1]
        ],
        V28 = [3, f1, me6, 0, [Ib1, JwA, QaA],
            [1, 1, 1]
        ],
        H28 = [3, f1, de6, 0, [Ib1, JwA, QaA],
            [1, 1, 1]
        ],
        D28 = [3, f1, ie6, 0, [BaA],
            [
                [0, 1]
            ]
        ],
        F28 = [3, f1, ne6, 0, [BaA, wkQ, Yb1, IaA, XkQ, kkQ, UkQ, JkQ, Db1],
            [0, 0, 0, 0, [() => mkQ, 0], 5, 5, 5, () => Sb1]
        ],
        lkQ = [3, f1, ce6, 0, [HB8, i08, SB8, nQ8, c08, y08, DQ8],
            [() => n28, () => T28, () => a28, () => d28, () => S28, [() => U28, 0], () => f28]
        ],
        E28 = [3, f1, AA8, 0, [VaA, QkQ, ZaA],
            [
                [() => XwA, 0], () => jb1, [() => FaA, 0]
            ]
        ],
        z28 = [3, f1, BA8, 0, [EK],
            [
                [() => dkQ, 0]
            ]
        ],
        C28 = [3, f1, QA8, 0, [VaA, QkQ, ZaA],
            [
                [() => XwA, 0], () => jb1, [() => FaA, 0]
            ]
        ],
        FaA = [3, f1, ZA8, 0, [JM, OkQ, GkQ],
            [0, [() => BwA, 0],
                [() => BwA, 0]
            ]
        ],
        $28 = [3, f1, YA8, 0, [],
            []
        ],
        U28 = [3, f1, JA8, 0, [KQ8],
            [
                [() => k98, 0]
            ]
        ],
        w28 = [3, f1, XA8, 0, [CQ8, dQ8],
            [0, 0]
        ],
        q28 = [3, f1, KA8, 0, [VaA, BkQ, p08, ZaA],
            [
                [() => XwA, 0],
                [() => rnA, 0],
                [() => rnA, 0],
                [() => FaA, 0]
            ]
        ],
        rnA = [3, f1, WA8, 0, [JB8],
            [
                [() => BwA, 0]
            ]
        ],
        N28 = [3, f1, FA8, 0, [OQ8, xQ8],
            [
                [() => yB8, 0],
                [() => dkQ, 0]
            ]
        ],
        L28 = [3, f1, CA8, 0, [],
            []
        ],
        XwA = [3, f1, EA8, 0, [OkQ, GkQ, MB8, OB8, ZkQ],
            [
                [() => BwA, 0],
                [() => BwA, 0],
                [() => xvQ, 0],
                [() => xvQ, 0], 1
            ]
        ],
        O28 = [3, f1, zA8, 0, [gQ8, YQ8],
            [
                [() => f98, 0],
                [() => v98, 0]
            ]
        ],
        M28 = [3, f1, UA8, 0, [LB8],
            [
                [() => b98, 0]
            ]
        ],
        R28 = [3, f1, qA8, 0, [VaA, BkQ, AB8, ZaA],
            [
                [() => XwA, 0],
                [() => rnA, 0], () => jb1, [() => FaA, 0]
            ]
        ],
        _28 = [3, f1, NA8, 0, [ZwA, YwA, $GA],
            [0, 0, 0]
        ],
        j28 = [3, f1, RA8, 0, [JM, ZkQ, WQ8, yl, hAA],
            [0, 0, 0, 0, 2]
        ],
        T28 = [3, f1, yA8, 0, [IkQ],
            [() => g98]
        ],
        P28 = [3, f1, jA8, 0, [JM, UB8, YB8, yl, hAA],
            [0, 1, 1, 0, 2]
        ],
        S28 = [3, f1, PA8, 0, [IkQ],
            [() => u98]
        ],
        x28 = [3, f1, SA8, 8, [GwA, ih],
            [0, [() => H48, 0]]
        ],
        y28 = [3, f1, vA8, 0, [EK, _kQ],
            [0, 64]
        ],
        ikQ = [3, f1, fA8, 0, [WB8, $Q8],
            [() => l28, () => b28]
        ],
        v28 = [3, f1, kA8, 0, [YaA, yl, hAA],
            [0, 0, 2]
        ],
        k28 = [3, f1, hA8, 8, [GwA, ih],
            [0, [() => D48, 0]]
        ],
        b28 = [3, f1, gA8, 0, [DkQ, gkQ],
            [1, 1]
        ],
        f28 = [3, f1, uA8, 0, [VQ8, HaA, KkQ],
            [1, () => akQ, () => ikQ]
        ],
        h28 = [3, f1, dA8, 0, [YaA, JM, yl, hAA],
            [0, 0, 0, 2]
        ],
        g28 = [3, f1, cA8, 0, [EK],
            [0]
        ],
        u28 = [3, f1, iA8, 0, [YaA, JM, yl, hAA],
            [0, 0, 0, 2]
        ],
        m28 = [3, f1, aA8, 0, [kl, YaA, pQ8, yl, hAA],
            [0, 0, 0, 0, 2]
        ],
        d28 = [3, f1, sA8, 0, [mQ8, iQ8],
            [() => c98, () => l98]
        ],
        p28 = [3, f1, rA8, 0, [ZwA, YwA, $GA, sQ8],
            [0, 0, 0, 0]
        ],
        c28 = [3, f1, A18, 0, [EK, _kQ],
            [0, 64]
        ],
        l28 = [3, f1, Q18, 0, [DkQ, gkQ],
            [1, 1]
        ],
        i28 = [3, f1, tA8, 0, [kl, JM, yl, hAA],
            [0, 0, 0, 2]
        ],
        n28 = [3, f1, G18, 0, [NB8],
            [() => i98]
        ],
        nkQ = [3, f1, eA8, 0, [RQ8, HQ8, kQ8, tvQ],
            [64, [() => e98, 0],
                [() => t98, 0], 0
            ]
        ],
        akQ = [3, f1, Z18, 0, [DB8, a08, xB8, oQ8, aQ8, l08, n08, v08, k08],
            [1, 1, 1, 1, 1, 1, 1, 1, 1]
        ],
        a28 = [3, f1, Y18, 0, [r08, PQ8],
            [() => m98, () => d98]
        ],
        okQ = [3, f1, J18, 0, [GwA, ih],
            [0, () => F48]
        ],
        rkQ = [3, f1, X18, 0, [TQ8, $B8, FB8, QB8],
            [1, 1, 1, 64]
        ],
        EaA = [-3, f1, q18, {
                [ZM]: bkQ,
                [YM]: 500
            },
            [IN],
            [0]
        ];
    SU.TypeRegistry.for(f1).registerError(EaA, bvQ);
    var o28 = [3, f1, W18, 0, [fAA, AaA, evQ, gAA, $GA, ZwA, YwA, XaA, bl],
            [
                [() => DaA, 16],
                [0, {
                    [FK]: Qb1
                }],
                [0, {
                    [FK]: ft6
                }],
                [0, 1],
                [0, {
                    [FK]: ovQ
                }],
                [0, {
                    [FK]: nvQ
                }],
                [0, {
                    [FK]: avQ
                }],
                [0, {
                    [FK]: tnA
                }],
                [0, {
                    [FK]: enA
                }]
            ]
        ],
        r28 = [3, f1, K18, 0, [fAA, AaA, XaA, bl],
            [
                [() => DaA, 16],
                [0, {
                    [FK]: Qb1
                }],
                [0, {
                    [FK]: tnA
                }],
                [0, {
                    [FK]: enA
                }]
            ]
        ],
        s28 = [3, f1, V18, 0, [fAA],
            [
                [() => DaA, 0]
            ]
        ],
        t28 = [3, f1, E18, 0, [gAA, fAA],
            [
                [0, 1],
                [() => E48, 16]
            ]
        ],
        e28 = [3, f1, z18, 0, [fAA],
            [
                [() => z48, 16]
            ]
        ],
        A98 = [3, f1, $18, 0, [fAA, AaA, evQ, gAA, $GA, ZwA, YwA, XaA, bl],
            [
                [() => DaA, 16],
                [0, {
                    [FK]: Qb1
                }],
                [0, {
                    [FK]: P08
                }],
                [0, 1],
                [0, {
                    [FK]: ovQ
                }],
                [0, {
                    [FK]: nvQ
                }],
                [0, {
                    [FK]: avQ
                }],
                [0, {
                    [FK]: tnA
                }],
                [0, {
                    [FK]: enA
                }]
            ]
        ],
        Q98 = [3, f1, U18, 0, [fAA, AaA, XaA, bl],
            [
                [() => w48, 16],
                [0, {
                    [FK]: S08
                }],
                [0, {
                    [FK]: tnA
                }],
                [0, {
                    [FK]: enA
                }]
            ]
        ],
        B98 = [3, f1, L18, 0, [PvQ, SvQ, jvQ, RvQ, Ab1, _vQ, TvQ],
            [
                [5, {
                    [bAA]: PvQ
                }],
                [5, {
                    [bAA]: SvQ
                }],
                [0, {
                    [bAA]: jvQ
                }],
                [1, {
                    [bAA]: RvQ
                }],
                [0, {
                    [bAA]: Ab1
                }],
                [0, {
                    [bAA]: _vQ
                }],
                [0, {
                    [bAA]: TvQ
                }]
            ]
        ],
        G98 = [3, f1, O18, 0, [Ab1, x08],
            [0, [() => _98, 0]]
        ],
        skQ = [3, f1, M18, 0, [SkQ, CGA],
            [0, [() => x98, 0]]
        ],
        Z98 = [3, f1, T18, 0, [SkQ],
            [0]
        ],
        Y98 = [3, f1, S18, 0, [ykQ, svQ],
            [0, 15]
        ],
        J98 = [-3, f1, R18, {
                [ZM]: _y,
                [YM]: 424
            },
            [IN, LkQ, cQ8],
            [0, 1, 0]
        ];
    SU.TypeRegistry.for(f1).registerError(J98, pvQ);
    var X98 = [-3, f1, j18, {
            [ZM]: _y,
            [YM]: 429
        },
        [IN],
        [0]
    ];
    SU.TypeRegistry.for(f1).registerError(X98, cvQ);
    var zaA = [-3, f1, P18, {
            [ZM]: _y,
            [YM]: 424
        },
        [IN, LkQ, bQ8],
        [0, 1, 0]
    ];
    SU.TypeRegistry.for(f1).registerError(zaA, ivQ);
    var Mb1 = [-3, f1, x18, {
            [ZM]: _y,
            [YM]: 408
        },
        [IN],
        [0]
    ];
    SU.TypeRegistry.for(f1).registerError(Mb1, lvQ);
    var I98 = [3, f1, b18, 8, [vl],
            [
                [() => Lb1, 0]
            ]
        ],
        CaA = [3, f1, k18, 0, [LQ8],
            [0]
        ],
        tkQ = [3, f1, f18, 0, [FQ8],
            [0]
        ],
        W98 = [3, f1, l18, 8, [EK, fkQ],
            [0, 0]
        ],
        K98 = [-3, f1, p18, {
                [ZM]: _y,
                [YM]: 404
            },
            [IN],
            [0]
        ];
    SU.TypeRegistry.for(f1).registerError(K98, uvQ);
    var Rb1 = [3, f1, s18, 0, [RB8, AkQ],
            [0, 0]
        ],
        ekQ = [3, f1, e18, 0, [ih, qb1, CGA, Xb1],
            [0, 0, () => n98, () => pkQ]
        ],
        V98 = [3, f1, A08, 0, [EK],
            [0]
        ],
        H98 = [3, f1, B08, 0, [tQ8, JwA, QaA],
            [1, 1, 1]
        ],
        D98 = [-3, f1, t18, {
                [ZM]: _y,
                [YM]: 400
            },
            [IN],
            [0]
        ];
    SU.TypeRegistry.for(f1).registerError(D98, mvQ);
    var $aA = [3, f1, G08, 0, [JM],
            [0]
        ],
        UaA = [-3, f1, J08, {
                [ZM]: bkQ,
                [YM]: 503
            },
            [IN],
            [0]
        ];
    SU.TypeRegistry.for(f1).registerError(UaA, dvQ);
    var F98 = [3, f1, Z08, 0, [kl],
            [0]
        ],
        E98 = [3, f1, n18, 0, [Yb1, gAA, MQ8, Db1, CB8],
            [
                [0, 4], 0, [() => vB8, 0], () => Sb1, () => a98
            ]
        ],
        z98 = [3, f1, a18, 0, [BaA],
            [0]
        ],
        C98 = [3, f1, Y08, 0, [kl],
            [0]
        ],
        $98 = [3, f1, X08, 0, [qQ8, jB8],
            [0, 0]
        ],
        waA = [-3, f1, K08, {
                [ZM]: _y,
                [YM]: 429
            },
            [IN],
            [0]
        ];
    SU.TypeRegistry.for(f1).registerError(waA, fvQ);
    var AbQ = [3, f1, w08, 0, [EkQ, hQ8, zB8, o08, s08],
            [1, 1, 1, 1, 1]
        ],
        _b1 = [3, f1, I08, 0, [wB8, KB8],
            [() => s98, () => L48]
        ],
        U98 = [3, f1, D08, 0, [KaA, CGA, IaA, JM],
            [0, () => r98, 0, 0]
        ],
        w98 = [3, f1, z08, 0, [KaA, JM, IaA],
            [0, 0, 0]
        ],
        q98 = [3, f1, U08, 0, [kl, JQ8, zQ8],
            [0, 0, () => O48]
        ],
        N98 = [3, f1, q08, 0, [KaA, kl, Wb1, JM],
            [0, 0, 15, 0]
        ],
        L98 = [3, f1, N08, 0, [Wb1],
            [0]
        ],
        O98 = [3, f1, L08, 0, [KaA, kl, JM],
            [0, 0, 0]
        ],
        qaA = [-3, f1, _08, {
                [ZM]: _y,
                [YM]: 400
            },
            [IN],
            [0]
        ];
    SU.TypeRegistry.for(f1).registerError(qaA, hvQ);
    var QbQ = [3, f1, R08, 0, [GwA, ih],
            [0, () => _48]
        ],
        M98 = [3, f1, T08, 0, [_B8, XQ8],
            [0, 0]
        ],
        R98 = [-3, hkQ, "BedrockRuntimeServiceException", 0, [],
            []
        ];
    SU.TypeRegistry.for(hkQ).registerError(R98, xU);
    var _98 = [1, f1, it6, 0, [() => uB8, 0]],
        j98 = [1, f1, Ve6, 0, () => A48],
        T98 = [1, f1, ke6, 0, () => cB8],
        P98 = [1, f1, qe6, 0, () => Q48],
        S98 = [1, f1, Ne6, 0, () => nB8],
        x98 = [1, f1, et6, 0, [() => B48, 0]],
        y98 = [1, f1, he6, 0, () => I48],
        BbQ = [1, f1, ae6, 0, [() => lkQ, 0]],
        v98 = [1, f1, se6, 0, [() => rnA, 0]],
        k98 = [1, f1, ee6, 0, [() => K48, 0]],
        xvQ = [1, f1, GA8, 0, [() => z28, 0]],
        jb1 = [1, f1, IA8, 0, () => w28],
        BwA = [1, f1, VA8, 0, [() => N28, 0]],
        b98 = [1, f1, $A8, 0, [() => XwA, 0]],
        f98 = [1, f1, wA8, 0, [() => M28, 0]],
        h98 = [1, f1, OA8, 0, [() => V48, 0]],
        g98 = [1, f1, _A8, 0, () => j28],
        u98 = [1, f1, TA8, 0, () => P28],
        m98 = [1, f1, bA8, 0, () => v28],
        d98 = [1, f1, pA8, 0, () => h28],
        p98 = [1, f1, lA8, 0, () => g28],
        c98 = [1, f1, nA8, 0, () => u28],
        l98 = [1, f1, oA8, 0, () => m28],
        i98 = [1, f1, B18, 0, () => i28],
        Tb1 = [1, f1, y18, 0, [() => skQ, 0]],
        n98 = [1, f1, Q08, 0, () => V98],
        Pb1 = [1, f1, o18, 0, [() => q48, 0]],
        a98 = [1, f1, H08, 0, () => $98],
        o98 = [1, f1, F08, 0, () => M48],
        r98 = [1, f1, C08, 0, () => R48],
        s98 = [1, f1, O08, 0, () => N48],
        t98 = [2, f1, oe6, 0, [0, 0],
            [() => BbQ, 0]
        ],
        e98 = [2, f1, re6, 0, [0, 0],
            [() => lkQ, 0]
        ],
        GbQ = [2, f1, h18, 8, 0, () => C48],
        ZbQ = [2, f1, d18, 8, 0, 0],
        Sb1 = [3, f1, pt6, 0, [rQ8],
            [() => gB8]
        ],
        A48 = [3, f1, Ke6, 0, [EK],
            [0]
        ],
        YbQ = [3, f1, He6, 0, [PB8, BQ8, ZQ8, GQ8, eQ8],
            [() => M98, () => K28, () => H28, () => V28, () => H98]
        ],
        Q48 = [3, f1, Ue6, 0, [EK],
            [0]
        ],
        B48 = [3, f1, Ye6, 0, [EK, GaA, YkQ, ukQ, wb1, Ub1, HkQ, Zb1, jkQ, d08, vkQ],
            [0, () => okQ, () => ckQ, () => QbQ, () => N98, () => U98, [() => JbQ, 0], () => Ob1, [() => $48, 0], () => lB8, () => ekQ]
        ],
        G48 = [3, f1, Ae6, 0, [EK, wb1, Ub1, jkQ, t08],
            [0, () => L98, () => o98, [() => U48, 0], () => iB8]
        ],
        Z48 = [3, f1, Be6, 0, [wb1, Ub1],
            [() => O98, () => w98]
        ],
        Y48 = [3, f1, Fe6, 0, [IN],
            [
                [() => skQ, 0]
            ]
        ],
        J48 = [3, f1, Me6, {
                [WaA]: 1
            },
            [_Q8, u08, g08, m08, jQ8, SQ8, Kb1, Vb1, Nb1, $b1, Eb1],
            [() => Z98, () => rB8, [() => oB8, 0], () => sB8, () => Y98, [() => Q28, 0],
                [() => EaA, 0],
                [() => zaA, 0],
                [() => qaA, 0],
                [() => waA, 0],
                [() => UaA, 0]
            ]
        ],
        X48 = [3, f1, Pe6, 0, [EQ8, AQ8],
            [
                [() => s28, 0],
                [() => J28, 0]
            ]
        ],
        I48 = [3, f1, ge6, 0, [EK],
            [0]
        ],
        W48 = [3, f1, pe6, 0, [vl, Fb1, EK, CGA],
            [21, () => Rb1, 0, () => y98]
        ],
        K48 = [3, f1, te6, 0, [TB8, wQ8, ZB8, UQ8, IB8, VB8, yQ8],
            [
                [() => R28, 0],
                [() => C28, 0],
                [() => q28, 0],
                [() => E28, 0],
                [() => O28, 0], () => L28, () => $28
            ]
        ],
        V48 = [3, f1, LA8, 0, [EK, GaA],
            [() => c28, [() => k28, 0]]
        ],
        JbQ = [3, f1, MA8, 0, [EK, GaA],
            [() => y28, [() => x28, 0]]
        ],
        H48 = [3, f1, xA8, 8, [vl],
            [21]
        ],
        D48 = [3, f1, mA8, 8, [vl],
            [21]
        ],
        F48 = [3, f1, w18, 0, [vl, Fb1],
            [21, () => Rb1]
        ],
        E48 = [3, f1, D18, {
                [WaA]: 1
            },
            [Jb1],
            [
                [() => dB8, 0]
            ]
        ],
        z48 = [3, f1, F18, {
                [WaA]: 1
            },
            [Jb1, Kb1, Vb1, Nb1, $b1, qkQ, Eb1],
            [
                [() => pB8, 0],
                [() => EaA, 0],
                [() => zaA, 0],
                [() => qaA, 0],
                [() => waA, 0],
                [() => Mb1, 0],
                [() => UaA, 0]
            ]
        ],
        C48 = [3, f1, g18, 0, [EK],
            [0]
        ],
        $48 = [3, f1, u18, 8, [lQ8, TkQ],
            [
                [() => W98, 0], 21
            ]
        ],
        U48 = [3, f1, m18, 8, [EK, TkQ, fkQ],
            [0, 21, 0]
        ],
        w48 = [3, f1, c18, {
                [WaA]: 1
            },
            [Jb1, Kb1, Vb1, Nb1, $b1, qkQ, Eb1],
            [
                [() => I98, 0],
                [() => EaA, 0],
                [() => zaA, 0],
                [() => qaA, 0],
                [() => waA, 0],
                [() => Mb1, 0],
                [() => UaA, 0]
            ]
        ],
        q48 = [3, f1, r18, 0, [EK, HkQ, Zb1],
            [0, [() => JbQ, 0], () => Ob1]
        ],
        N48 = [3, f1, M08, 0, [EB8, BB8, Zb1],
            [() => q98, () => C98, () => Ob1]
        ],
        L48 = [3, f1, W08, 0, [h08, b08, qB8],
            [() => mB8, () => bB8, () => F98]
        ],
        O48 = [3, f1, V08, 0, [zkQ],
            [15]
        ],
        M48 = [3, f1, E08, 0, [EK],
            [0]
        ],
        R48 = [3, f1, $08, 0, [zkQ, EK, GaA, YkQ, ukQ, vkQ],
            [15, 0, () => okQ, () => ckQ, () => QbQ, () => ekQ]
        ],
        _48 = [3, f1, j08, 0, [vl, Fb1],
            [21, () => Rb1]
        ],
        j48 = [9, f1, gt6, {
            [jy]: ["POST", "/guardrail/{guardrailIdentifier}/version/{guardrailVersion}/apply", 200]
        }, () => fB8, () => hB8],
        T48 = [9, f1, be6, {
            [jy]: ["POST", "/model/{modelId}/converse", 200]
        }, () => eB8, () => A28],
        P48 = [9, f1, $e6, {
            [jy]: ["POST", "/model/{modelId}/converse-stream", 200]
        }, () => G28, () => Z28],
        S48 = [9, f1, ve6, {
            [jy]: ["POST", "/model/{modelId}/count-tokens", 200]
        }, () => I28, () => W28],
        x48 = [9, f1, le6, {
            [jy]: ["GET", "/async-invoke/{invocationArn}", 200]
        }, () => D28, () => F28],
        y48 = [9, f1, I18, {
            [jy]: ["POST", "/model/{modelId}/invoke", 200]
        }, () => o28, () => r28],
        v48 = [9, f1, H18, {
            [jy]: ["POST", "/model/{modelId}/invoke-with-bidirectional-stream", 200]
        }, () => t28, () => e28],
        k48 = [9, f1, C18, {
            [jy]: ["POST", "/model/{modelId}/invoke-with-response-stream", 200]
        }, () => A98, () => Q98],
        b48 = [9, f1, N18, {
            [jy]: ["GET", "/async-invoke", 200]
        }, () => B98, () => G98],
        f48 = [9, f1, i18, {
            [jy]: ["POST", "/async-invoke", 200]
        }, () => E98, () => z98];
    class xb1 extends QF.Command.classBuilder().ep(Ry).m(function(A, Q, B, G) {
        return [yj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AmazonBedrockFrontendService", "ApplyGuardrail", {}).n("BedrockRuntimeClient", "ApplyGuardrailCommand").sc(j48).build() {}
    class yb1 extends QF.Command.classBuilder().ep(Ry).m(function(A, Q, B, G) {
        return [yj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AmazonBedrockFrontendService", "Converse", {}).n("BedrockRuntimeClient", "ConverseCommand").sc(T48).build() {}
    class vb1 extends QF.Command.classBuilder().ep(Ry).m(function(A, Q, B, G) {
        return [yj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AmazonBedrockFrontendService", "ConverseStream", {
        eventStream: {
            output: !0
        }
    }).n("BedrockRuntimeClient", "ConverseStreamCommand").sc(P48).build() {}
    class kb1 extends QF.Command.classBuilder().ep(Ry).m(function(A, Q, B, G) {
        return [yj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AmazonBedrockFrontendService", "CountTokens", {}).n("BedrockRuntimeClient", "CountTokensCommand").sc(S48).build() {}
    class bb1 extends QF.Command.classBuilder().ep(Ry).m(function(A, Q, B, G) {
        return [yj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AmazonBedrockFrontendService", "GetAsyncInvoke", {}).n("BedrockRuntimeClient", "GetAsyncInvokeCommand").sc(x48).build() {}
    class fb1 extends QF.Command.classBuilder().ep(Ry).m(function(A, Q, B, G) {
        return [yj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AmazonBedrockFrontendService", "InvokeModel", {}).n("BedrockRuntimeClient", "InvokeModelCommand").sc(y48).build() {}
    class hb1 extends QF.Command.classBuilder().ep(Ry).m(function(A, Q, B, G) {
        return [yj.getEndpointPlugin(B, A.getEndpointParameterInstructions()), yvQ.getEventStreamPlugin(B), vvQ.getWebSocketPlugin(B, {
            headerPrefix: "x-amz-bedrock-"
        })]
    }).s("AmazonBedrockFrontendService", "InvokeModelWithBidirectionalStream", {
        eventStream: {
            input: !0,
            output: !0
        }
    }).n("BedrockRuntimeClient", "InvokeModelWithBidirectionalStreamCommand").sc(v48).build() {}
    class gb1 extends QF.Command.classBuilder().ep(Ry).m(function(A, Q, B, G) {
        return [yj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AmazonBedrockFrontendService", "InvokeModelWithResponseStream", {
        eventStream: {
            output: !0
        }
    }).n("BedrockRuntimeClient", "InvokeModelWithResponseStreamCommand").sc(k48).build() {}
    class NaA extends QF.Command.classBuilder().ep(Ry).m(function(A, Q, B, G) {
        return [yj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AmazonBedrockFrontendService", "ListAsyncInvokes", {}).n("BedrockRuntimeClient", "ListAsyncInvokesCommand").sc(b48).build() {}
    class ub1 extends QF.Command.classBuilder().ep(Ry).m(function(A, Q, B, G) {
        return [yj.getEndpointPlugin(B, A.getEndpointParameterInstructions())]
    }).s("AmazonBedrockFrontendService", "StartAsyncInvoke", {}).n("BedrockRuntimeClient", "StartAsyncInvokeCommand").sc(f48).build() {}
    var h48 = {
        ApplyGuardrailCommand: xb1,
        ConverseCommand: yb1,
        ConverseStreamCommand: vb1,
        CountTokensCommand: kb1,
        GetAsyncInvokeCommand: bb1,
        InvokeModelCommand: fb1,
        InvokeModelWithBidirectionalStreamCommand: hb1,
        InvokeModelWithResponseStreamCommand: gb1,
        ListAsyncInvokesCommand: NaA,
        StartAsyncInvokeCommand: ub1
    };
    class mb1 extends snA {}
    QF.createAggregatedClient(h48, mb1);
    var g48 = onA.createPaginator(snA, NaA, "nextToken", "nextToken", "maxResults"),
        u48 = {
            COMPLETED: "Completed",
            FAILED: "Failed",
            IN_PROGRESS: "InProgress"
        },
        m48 = {
            SUBMISSION_TIME: "SubmissionTime"
        },
        d48 = {
            ASCENDING: "Ascending",
            DESCENDING: "Descending"
        },
        p48 = {
            JPEG: "jpeg",
            PNG: "png"
        },
        c48 = {
            GROUNDING_SOURCE: "grounding_source",
            GUARD_CONTENT: "guard_content",
            QUERY: "query"
        },
        l48 = {
            FULL: "FULL",
            INTERVENTIONS: "INTERVENTIONS"
        },
        i48 = {
            INPUT: "INPUT",
            OUTPUT: "OUTPUT"
        },
        n48 = {
            GUARDRAIL_INTERVENED: "GUARDRAIL_INTERVENED",
            NONE: "NONE"
        },
        a48 = {
            ALWAYS_FALSE: "ALWAYS_FALSE",
            ALWAYS_TRUE: "ALWAYS_TRUE"
        },
        o48 = {
            BLOCKED: "BLOCKED",
            NONE: "NONE"
        },
        r48 = {
            HIGH: "HIGH",
            LOW: "LOW",
            MEDIUM: "MEDIUM",
            NONE: "NONE"
        },
        s48 = {
            HIGH: "HIGH",
            LOW: "LOW",
            MEDIUM: "MEDIUM",
            NONE: "NONE"
        },
        t48 = {
            HATE: "HATE",
            INSULTS: "INSULTS",
            MISCONDUCT: "MISCONDUCT",
            PROMPT_ATTACK: "PROMPT_ATTACK",
            SEXUAL: "SEXUAL",
            VIOLENCE: "VIOLENCE"
        },
        e48 = {
            BLOCKED: "BLOCKED",
            NONE: "NONE"
        },
        A68 = {
            GROUNDING: "GROUNDING",
            RELEVANCE: "RELEVANCE"
        },
        Q68 = {
            ANONYMIZED: "ANONYMIZED",
            BLOCKED: "BLOCKED",
            NONE: "NONE"
        },
        B68 = {
            ADDRESS: "ADDRESS",
            AGE: "AGE",
            AWS_ACCESS_KEY: "AWS_ACCESS_KEY",
            AWS_SECRET_KEY: "AWS_SECRET_KEY",
            CA_HEALTH_NUMBER: "CA_HEALTH_NUMBER",
            CA_SOCIAL_INSURANCE_NUMBER: "CA_SOCIAL_INSURANCE_NUMBER",
            CREDIT_DEBIT_CARD_CVV: "CREDIT_DEBIT_CARD_CVV",
            CREDIT_DEBIT_CARD_EXPIRY: "CREDIT_DEBIT_CARD_EXPIRY",
            CREDIT_DEBIT_CARD_NUMBER: "CREDIT_DEBIT_CARD_NUMBER",
            DRIVER_ID: "DRIVER_ID",
            EMAIL: "EMAIL",
            INTERNATIONAL_BANK_ACCOUNT_NUMBER: "INTERNATIONAL_BANK_ACCOUNT_NUMBER",
            IP_ADDRESS: "IP_ADDRESS",
            LICENSE_PLATE: "LICENSE_PLATE",
            MAC_ADDRESS: "MAC_ADDRESS",
            NAME: "NAME",
            PASSWORD: "PASSWORD",
            PHONE: "PHONE",
            PIN: "PIN",
            SWIFT_CODE: "SWIFT_CODE",
            UK_NATIONAL_HEALTH_SERVICE_NUMBER: "UK_NATIONAL_HEALTH_SERVICE_NUMBER",
            UK_NATIONAL_INSURANCE_NUMBER: "UK_NATIONAL_INSURANCE_NUMBER",
            UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER: "UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER",
            URL: "URL",
            USERNAME: "USERNAME",
            US_BANK_ACCOUNT_NUMBER: "US_BANK_ACCOUNT_NUMBER",
            US_BANK_ROUTING_NUMBER: "US_BANK_ROUTING_NUMBER",
            US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER: "US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER",
            US_PASSPORT_NUMBER: "US_PASSPORT_NUMBER",
            US_SOCIAL_SECURITY_NUMBER: "US_SOCIAL_SECURITY_NUMBER",
            VEHICLE_IDENTIFICATION_NUMBER: "VEHICLE_IDENTIFICATION_NUMBER"
        },
        G68 = {
            BLOCKED: "BLOCKED",
            NONE: "NONE"
        },
        Z68 = {
            DENY: "DENY"
        },
        Y68 = {
            BLOCKED: "BLOCKED",
            NONE: "NONE"
        },
        J68 = {
            PROFANITY: "PROFANITY"
        },
        X68 = {
            DISABLED: "disabled",
            ENABLED: "enabled",
            ENABLED_FULL: "enabled_full"
        },
        I68 = {
            DEFAULT: "default"
        },
        W68 = {
            CSV: "csv",
            DOC: "doc",
            DOCX: "docx",
            HTML: "html",
            MD: "md",
            PDF: "pdf",
            TXT: "txt",
            XLS: "xls",
            XLSX: "xlsx"
        },
        K68 = {
            JPEG: "jpeg",
            PNG: "png"
        },
        V68 = {
            GROUNDING_SOURCE: "grounding_source",
            GUARD_CONTENT: "guard_content",
            QUERY: "query"
        },
        H68 = {
            GIF: "gif",
            JPEG: "jpeg",
            PNG: "png",
            WEBP: "webp"
        },
        D68 = {
            FLV: "flv",
            MKV: "mkv",
            MOV: "mov",
            MP4: "mp4",
            MPEG: "mpeg",
            MPG: "mpg",
            THREE_GP: "three_gp",
            WEBM: "webm",
            WMV: "wmv"
        },
        F68 = {
            ERROR: "error",
            SUCCESS: "success"
        },
        E68 = {
            SERVER_TOOL_USE: "server_tool_use"
        },
        z68 = {
            ASSISTANT: "assistant",
            USER: "user"
        },
        C68 = {
            OPTIMIZED: "optimized",
            STANDARD: "standard"
        },
        $68 = {
            DEFAULT: "default",
            FLEX: "flex",
            PRIORITY: "priority"
        },
        U68 = {
            CONTENT_FILTERED: "content_filtered",
            END_TURN: "end_turn",
            GUARDRAIL_INTERVENED: "guardrail_intervened",
            MAX_TOKENS: "max_tokens",
            MODEL_CONTEXT_WINDOW_EXCEEDED: "model_context_window_exceeded",
            STOP_SEQUENCE: "stop_sequence",
            TOOL_USE: "tool_use"
        },
        w68 = {
            ASYNC: "async",
            SYNC: "sync"
        },
        q68 = {
            DISABLED: "DISABLED",
            ENABLED: "ENABLED",
            ENABLED_FULL: "ENABLED_FULL"
        };
    Object.defineProperty(db1, "$Command", {
        enumerable: !0,
        get: function() {
            return QF.Command
        }
    });
    Object.defineProperty(db1, "__Client", {
        enumerable: !0,
        get: function() {
            return QF.Client
        }
    });
    db1.AccessDeniedException = kvQ;
    db1.ApplyGuardrailCommand = xb1;
    db1.AsyncInvokeStatus = u48;
    db1.BedrockRuntime = mb1;
    db1.BedrockRuntimeClient = snA;
    db1.BedrockRuntimeServiceException = xU;
    db1.CachePointType = I68;
    db1.ConflictException = gvQ;
    db1.ConversationRole = z68;
    db1.ConverseCommand = yb1;
    db1.ConverseStreamCommand = vb1;
    db1.CountTokensCommand = kb1;
    db1.DocumentFormat = W68;
    db1.GetAsyncInvokeCommand = bb1;
    db1.GuardrailAction = n48;
    db1.GuardrailAutomatedReasoningLogicWarningType = a48;
    db1.GuardrailContentFilterConfidence = r48;
    db1.GuardrailContentFilterStrength = s48;
    db1.GuardrailContentFilterType = t48;
    db1.GuardrailContentPolicyAction = o48;
    db1.GuardrailContentQualifier = c48;
    db1.GuardrailContentSource = i48;
    db1.GuardrailContextualGroundingFilterType = A68;
    db1.GuardrailContextualGroundingPolicyAction = e48;
    db1.GuardrailConverseContentQualifier = V68;
    db1.GuardrailConverseImageFormat = K68;
    db1.GuardrailImageFormat = p48;
    db1.GuardrailManagedWordType = J68;
    db1.GuardrailOutputScope = l48;
    db1.GuardrailPiiEntityType = B68;
    db1.GuardrailSensitiveInformationPolicyAction = Q68;
    db1.GuardrailStreamProcessingMode = w68;
    db1.GuardrailTopicPolicyAction = G68;
    db1.GuardrailTopicType = Z68;
    db1.GuardrailTrace = X68;
    db1.GuardrailWordPolicyAction = Y68;
    db1.ImageFormat = H68;
    db1.InternalServerException = bvQ;
    db1.InvokeModelCommand = fb1;
    db1.InvokeModelWithBidirectionalStreamCommand = hb1;
    db1.InvokeModelWithResponseStreamCommand = gb1;
    db1.ListAsyncInvokesCommand = NaA;
    db1.ModelErrorException = pvQ;
    db1.ModelNotReadyException = cvQ;
    db1.ModelStreamErrorException = ivQ;
    db1.ModelTimeoutException = lvQ;
    db1.PerformanceConfigLatency = C68;
    db1.ResourceNotFoundException = uvQ;
    db1.ServiceQuotaExceededException = mvQ;
    db1.ServiceTierType = $68;
    db1.ServiceUnavailableException = dvQ;
    db1.SortAsyncInvocationBy = m48;
    db1.SortOrder = d48;
    db1.StartAsyncInvokeCommand = ub1;
    db1.StopReason = U68;
    db1.ThrottlingException = fvQ;
    db1.ToolResultStatus = F68;
    db1.ToolUseType = E68;
    db1.Trace = q68;
    db1.ValidationException = hvQ;
    db1.VideoFormat = D68;
    db1.paginateListAsyncInvokes = g48
});
