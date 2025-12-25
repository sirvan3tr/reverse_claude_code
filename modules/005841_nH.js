var nH = O(() => {
    OIA();
    O41 = [Da, "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"], Bk = g40((A) => A !== null && (typeof A === "object" || typeof A === "function")), gcB = UZ([p1(), g7().int()]), ucB = p1(), Ny3 = qF({
        ttl: UZ([g7(), JjA()]).optional(),
        pollInterval: g7().optional()
    }), d40 = qF({
        taskId: p1()
    }), Ly3 = qF({
        progressToken: gcB.optional(),
        [Gk]: d40.optional()
    }), $w = qF({
        task: Ny3.optional(),
        _meta: Ly3.optional()
    }), NF = CB({
        method: p1(),
        params: $w.optional()
    }), zBA = qF({
        _meta: CB({
            [Gk]: E9(d40)
        }).passthrough().optional()
    }), zR = CB({
        method: p1(),
        params: zBA.optional()
    }), Xz = qF({
        _meta: qF({
            [Gk]: d40.optional()
        }).optional()
    }), R41 = UZ([p1(), g7().int()]), mcB = CB({
        jsonrpc: B9(M41),
        id: R41,
        ...NF.shape
    }).strict(), dcB = CB({
        jsonrpc: B9(M41),
        ...zR.shape
    }).strict(), ccB = CB({
        jsonrpc: B9(M41),
        id: R41,
        result: Xz
    }).strict();
    (function(A) {
        A[A.ConnectionClosed = -32000] = "ConnectionClosed", A[A.RequestTimeout = -32001] = "RequestTimeout", A[A.ParseError = -32700] = "ParseError", A[A.InvalidRequest = -32600] = "InvalidRequest", A[A.MethodNotFound = -32601] = "MethodNotFound", A[A.InvalidParams = -32602] = "InvalidParams", A[A.InternalError = -32603] = "InternalError", A[A.UrlElicitationRequired = -32042] = "UrlElicitationRequired"
    })(E4 || (E4 = {}));
    lcB = CB({
        jsonrpc: B9(M41),
        id: R41,
        error: CB({
            code: g7().int(),
            message: p1(),
            data: E9(EW())
        })
    }).strict(), Zk = UZ([mcB, dcB, ccB, lcB]), cu = Xz.strict(), Oy3 = zBA.extend({
        requestId: R41,
        reason: p1().optional()
    }), _41 = zR.extend({
        method: B9("notifications/cancelled"),
        params: Oy3
    }), My3 = CB({
        src: p1(),
        mimeType: p1().optional(),
        sizes: dB(p1()).optional()
    }), KjA = CB({
        icons: dB(My3).optional()
    }), MIA = CB({
        name: p1(),
        title: p1().optional()
    }), ncB = MIA.extend({
        ...MIA.shape,
        ...KjA.shape,
        version: p1(),
        websiteUrl: p1().optional()
    }), Ry3 = XjA(CB({
        applyDefaults: $Z().optional()
    }), UI(p1(), EW())), _y3 = N41((A) => {
        if (A && typeof A === "object" && !Array.isArray(A)) {
            if (Object.keys(A).length === 0) return {
                form: {}
            }
        }
        return A
    }, XjA(CB({
        form: Ry3.optional(),
        url: Bk.optional()
    }), UI(p1(), EW()).optional())), jy3 = CB({
        list: E9(CB({}).passthrough()),
        cancel: E9(CB({}).passthrough()),
        requests: E9(CB({
            sampling: E9(CB({
                createMessage: E9(CB({}).passthrough())
            }).passthrough()),
            elicitation: E9(CB({
                create: E9(CB({}).passthrough())
            }).passthrough())
        }).passthrough())
    }).passthrough(), Ty3 = CB({
        list: E9(CB({}).passthrough()),
        cancel: E9(CB({}).passthrough()),
        requests: E9(CB({
            tools: E9(CB({
                call: E9(CB({}).passthrough())
            }).passthrough())
        }).passthrough())
    }).passthrough(), Py3 = CB({
        experimental: UI(p1(), Bk).optional(),
        sampling: CB({
            context: Bk.optional(),
            tools: Bk.optional()
        }).optional(),
        elicitation: _y3.optional(),
        roots: CB({
            listChanged: $Z().optional()
        }).optional(),
        tasks: E9(jy3)
    }), Sy3 = $w.extend({
        protocolVersion: p1(),
        capabilities: Py3,
        clientInfo: ncB
    }), p40 = NF.extend({
        method: B9("initialize"),
        params: Sy3
    }), xy3 = CB({
        experimental: UI(p1(), Bk).optional(),
        logging: Bk.optional(),
        completions: Bk.optional(),
        prompts: E9(CB({
            listChanged: E9($Z())
        })),
        resources: CB({
            subscribe: $Z().optional(),
            listChanged: $Z().optional()
        }).optional(),
        tools: CB({
            listChanged: $Z().optional()
        }).optional(),
        tasks: E9(Ty3)
    }).passthrough(), c40 = Xz.extend({
        protocolVersion: p1(),
        capabilities: xy3,
        serverInfo: ncB,
        instructions: p1().optional()
    }), j41 = zR.extend({
        method: B9("notifications/initialized")
    }), T41 = NF.extend({
        method: B9("ping")
    }), yy3 = CB({
        progress: g7(),
        total: E9(g7()),
        message: E9(p1())
    }), vy3 = CB({
        ...zBA.shape,
        ...yy3.shape,
        progressToken: gcB
    }), P41 = zR.extend({
        method: B9("notifications/progress"),
        params: vy3
    }), ky3 = $w.extend({
        cursor: ucB.optional()
    }), VjA = NF.extend({
        params: ky3.optional()
    }), HjA = Xz.extend({
        nextCursor: E9(ucB)
    }), DjA = CB({
        taskId: p1(),
        status: iH(["working", "input_required", "completed", "failed", "cancelled"]),
        ttl: UZ([g7(), JjA()]),
        createdAt: p1(),
        lastUpdatedAt: p1(),
        pollInterval: E9(g7()),
        statusMessage: E9(p1())
    }), lu = Xz.extend({
        task: DjA
    }), by3 = zBA.merge(DjA), FjA = zR.extend({
        method: B9("notifications/tasks/status"),
        params: by3
    }), S41 = NF.extend({
        method: B9("tasks/get"),
        params: $w.extend({
            taskId: p1()
        })
    }), x41 = Xz.merge(DjA), y41 = NF.extend({
        method: B9("tasks/result"),
        params: $w.extend({
            taskId: p1()
        })
    }), v41 = VjA.extend({
        method: B9("tasks/list")
    }), k41 = HjA.extend({
        tasks: dB(DjA)
    }), ocB = NF.extend({
        method: B9("tasks/cancel"),
        params: $w.extend({
            taskId: p1()
        })
    }), rcB = Xz.merge(DjA), scB = CB({
        uri: p1(),
        mimeType: E9(p1()),
        _meta: UI(p1(), EW()).optional()
    }), tcB = scB.extend({
        text: p1()
    }), l40 = p1().refine((A) => {
        try {
            return atob(A), !0
        } catch (Q) {
            return !1
        }
    }, {
        message: "Invalid Base64 string"
    }), ecB = scB.extend({
        blob: l40
    }), RIA = CB({
        audience: dB(iH(["user", "assistant"])).optional(),
        priority: g7().min(0).max(1).optional(),
        lastModified: qIA.datetime({
            offset: !0
        }).optional()
    }), AlB = CB({
        ...MIA.shape,
        ...KjA.shape,
        uri: p1(),
        description: E9(p1()),
        mimeType: E9(p1()),
        annotations: RIA.optional(),
        _meta: E9(qF({}))
    }), fy3 = CB({
        ...MIA.shape,
        ...KjA.shape,
        uriTemplate: p1(),
        description: E9(p1()),
        mimeType: E9(p1()),
        annotations: RIA.optional(),
        _meta: E9(qF({}))
    }), hy3 = VjA.extend({
        method: B9("resources/list")
    }), $BA = HjA.extend({
        resources: dB(AlB)
    }), gy3 = VjA.extend({
        method: B9("resources/templates/list")
    }), i40 = HjA.extend({
        resourceTemplates: dB(fy3)
    }), n40 = $w.extend({
        uri: p1()
    }), uy3 = n40, my3 = NF.extend({
        method: B9("resources/read"),
        params: uy3
    }), UBA = Xz.extend({
        contents: dB(UZ([tcB, ecB]))
    }), dy3 = zR.extend({
        method: B9("notifications/resources/list_changed")
    }), py3 = n40, cy3 = NF.extend({
        method: B9("resources/subscribe"),
        params: py3
    }), ly3 = n40, iy3 = NF.extend({
        method: B9("resources/unsubscribe"),
        params: ly3
    }), ny3 = zBA.extend({
        uri: p1()
    }), ay3 = zR.extend({
        method: B9("notifications/resources/updated"),
        params: ny3
    }), oy3 = CB({
        name: p1(),
        description: E9(p1()),
        required: E9($Z())
    }), ry3 = CB({
        ...MIA.shape,
        ...KjA.shape,
        description: E9(p1()),
        arguments: E9(dB(oy3)),
        _meta: E9(qF({}))
    }), sy3 = VjA.extend({
        method: B9("prompts/list")
    }), EjA = HjA.extend({
        prompts: dB(ry3)
    }), ty3 = $w.extend({
        name: p1(),
        arguments: UI(p1(), p1()).optional()
    }), ey3 = NF.extend({
        method: B9("prompts/get"),
        params: ty3
    }), a40 = CB({
        type: B9("text"),
        text: p1(),
        annotations: RIA.optional(),
        _meta: UI(p1(), EW()).optional()
    }), o40 = CB({
        type: B9("image"),
        data: l40,
        mimeType: p1(),
        annotations: RIA.optional(),
        _meta: UI(p1(), EW()).optional()
    }), r40 = CB({
        type: B9("audio"),
        data: l40,
        mimeType: p1(),
        annotations: RIA.optional(),
        _meta: UI(p1(), EW()).optional()
    }), Av3 = CB({
        type: B9("tool_use"),
        name: p1(),
        id: p1(),
        input: CB({}).passthrough(),
        _meta: E9(CB({}).passthrough())
    }).passthrough(), Qv3 = CB({
        type: B9("resource"),
        resource: UZ([tcB, ecB]),
        annotations: RIA.optional(),
        _meta: UI(p1(), EW()).optional()
    }), Bv3 = AlB.extend({
        type: B9("resource_link")
    }), s40 = UZ([a40, o40, r40, Bv3, Qv3]), Gv3 = CB({
        role: iH(["user", "assistant"]),
        content: s40
    }), t40 = Xz.extend({
        description: E9(p1()),
        messages: dB(Gv3)
    }), Zv3 = zR.extend({
        method: B9("notifications/prompts/list_changed")
    }), Yv3 = CB({
        title: p1().optional(),
        readOnlyHint: $Z().optional(),
        destructiveHint: $Z().optional(),
        idempotentHint: $Z().optional(),
        openWorldHint: $Z().optional()
    }), Jv3 = CB({
        taskSupport: iH(["required", "optional", "forbidden"]).optional()
    }), QlB = CB({
        ...MIA.shape,
        ...KjA.shape,
        description: p1().optional(),
        inputSchema: CB({
            type: B9("object"),
            properties: UI(p1(), Bk).optional(),
            required: dB(p1()).optional()
        }).catchall(EW()),
        outputSchema: CB({
            type: B9("object"),
            properties: UI(p1(), Bk).optional(),
            required: dB(p1()).optional()
        }).catchall(EW()).optional(),
        annotations: E9(Yv3),
        execution: E9(Jv3),
        _meta: UI(p1(), EW()).optional()
    }), zjA = VjA.extend({
        method: B9("tools/list")
    }), CjA = HjA.extend({
        tools: dB(QlB)
    }), A$ = Xz.extend({
        content: dB(s40).default([]),
        structuredContent: UI(p1(), EW()).optional(),
        isError: E9($Z())
    }), doG = A$.or(Xz.extend({
        toolResult: EW()
    })), Xv3 = $w.extend({
        name: p1(),
        arguments: E9(UI(p1(), EW()))
    }), wBA = NF.extend({
        method: B9("tools/call"),
        params: Xv3
    }), Iv3 = zR.extend({
        method: B9("notifications/tools/list_changed")
    }), $jA = iH(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]), Wv3 = $w.extend({
        level: $jA
    }), e40 = NF.extend({
        method: B9("logging/setLevel"),
        params: Wv3
    }), Kv3 = zBA.extend({
        level: $jA,
        logger: p1().optional(),
        data: EW()
    }), Vv3 = zR.extend({
        method: B9("notifications/message"),
        params: Kv3
    }), Hv3 = CB({
        name: p1().optional()
    }), Dv3 = CB({
        hints: E9(dB(Hv3)),
        costPriority: E9(g7().min(0).max(1)),
        speedPriority: E9(g7().min(0).max(1)),
        intelligencePriority: E9(g7().min(0).max(1))
    }), Fv3 = CB({
        mode: E9(iH(["auto", "required", "none"]))
    }), Ev3 = CB({
        type: B9("tool_result"),
        toolUseId: p1().describe("The unique identifier for the corresponding tool call."),
        content: dB(s40).default([]),
        structuredContent: CB({}).passthrough().optional(),
        isError: E9($Z()),
        _meta: E9(CB({}).passthrough())
    }).passthrough(), zv3 = w41("type", [a40, o40, r40]), L41 = w41("type", [a40, o40, r40, Av3, Ev3]), Cv3 = CB({
        role: iH(["user", "assistant"]),
        content: UZ([L41, dB(L41)]),
        _meta: E9(CB({}).passthrough())
    }).passthrough(), $v3 = $w.extend({
        messages: dB(Cv3),
        modelPreferences: Dv3.optional(),
        systemPrompt: p1().optional(),
        includeContext: iH(["none", "thisServer", "allServers"]).optional(),
        temperature: g7().optional(),
        maxTokens: g7().int(),
        stopSequences: dB(p1()).optional(),
        metadata: Bk.optional(),
        tools: E9(dB(QlB)),
        toolChoice: E9(Fv3)
    }), A60 = NF.extend({
        method: B9("sampling/createMessage"),
        params: $v3
    }), UjA = Xz.extend({
        model: p1(),
        stopReason: E9(iH(["endTurn", "stopSequence", "maxTokens"]).or(p1())),
        role: iH(["user", "assistant"]),
        content: zv3
    }), Q60 = Xz.extend({
        model: p1(),
        stopReason: E9(iH(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(p1())),
        role: iH(["user", "assistant"]),
        content: UZ([L41, dB(L41)])
    }), Uv3 = CB({
        type: B9("boolean"),
        title: p1().optional(),
        description: p1().optional(),
        default: $Z().optional()
    }), wv3 = CB({
        type: B9("string"),
        title: p1().optional(),
        description: p1().optional(),
        minLength: g7().optional(),
        maxLength: g7().optional(),
        format: iH(["email", "uri", "date", "date-time"]).optional(),
        default: p1().optional()
    }), qv3 = CB({
        type: iH(["number", "integer"]),
        title: p1().optional(),
        description: p1().optional(),
        minimum: g7().optional(),
        maximum: g7().optional(),
        default: g7().optional()
    }), Nv3 = CB({
        type: B9("string"),
        title: p1().optional(),
        description: p1().optional(),
        enum: dB(p1()),
        default: p1().optional()
    }), Lv3 = CB({
        type: B9("string"),
        title: p1().optional(),
        description: p1().optional(),
        oneOf: dB(CB({
            const: p1(),
            title: p1()
        })),
        default: p1().optional()
    }), Ov3 = CB({
        type: B9("string"),
        title: p1().optional(),
        description: p1().optional(),
        enum: dB(p1()),
        enumNames: dB(p1()).optional(),
        default: p1().optional()
    }), Mv3 = UZ([Nv3, Lv3]), Rv3 = CB({
        type: B9("array"),
        title: p1().optional(),
        description: p1().optional(),
        minItems: g7().optional(),
        maxItems: g7().optional(),
        items: CB({
            type: B9("string"),
            enum: dB(p1())
        }),
        default: dB(p1()).optional()
    }), _v3 = CB({
        type: B9("array"),
        title: p1().optional(),
        description: p1().optional(),
        minItems: g7().optional(),
        maxItems: g7().optional(),
        items: CB({
            anyOf: dB(CB({
                const: p1(),
                title: p1()
            }))
        }),
        default: dB(p1()).optional()
    }), jv3 = UZ([Rv3, _v3]), Tv3 = UZ([Ov3, Mv3, jv3]), Pv3 = UZ([Tv3, Uv3, wv3, qv3]), Sv3 = $w.extend({
        mode: B9("form").optional(),
        message: p1(),
        requestedSchema: CB({
            type: B9("object"),
            properties: UI(p1(), Pv3),
            required: dB(p1()).optional()
        })
    }), xv3 = $w.extend({
        mode: B9("url"),
        message: p1(),
        elicitationId: p1(),
        url: p1().url()
    }), yv3 = UZ([Sv3, xv3]), b41 = NF.extend({
        method: B9("elicitation/create"),
        params: yv3
    }), vv3 = zBA.extend({
        elicitationId: p1()
    }), kv3 = zR.extend({
        method: B9("notifications/elicitation/complete"),
        params: vv3
    }), _IA = Xz.extend({
        action: iH(["accept", "decline", "cancel"]),
        content: N41((A) => A === null ? void 0 : A, UI(p1(), UZ([p1(), g7(), $Z(), dB(p1())])).optional())
    }), bv3 = CB({
        type: B9("ref/resource"),
        uri: p1()
    }), fv3 = CB({
        type: B9("ref/prompt"),
        name: p1()
    }), hv3 = $w.extend({
        ref: UZ([fv3, bv3]),
        argument: CB({
            name: p1(),
            value: p1()
        }),
        context: CB({
            arguments: UI(p1(), p1()).optional()
        }).optional()
    }), gv3 = NF.extend({
        method: B9("completion/complete"),
        params: hv3
    }), B60 = Xz.extend({
        completion: qF({
            values: dB(p1()).max(100),
            total: E9(g7().int()),
            hasMore: E9($Z())
        })
    }), uv3 = CB({
        uri: p1().startsWith("file://"),
        name: p1().optional(),
        _meta: UI(p1(), EW()).optional()
    }), G60 = NF.extend({
        method: B9("roots/list")
    }), Z60 = Xz.extend({
        roots: dB(uv3)
    }), mv3 = zR.extend({
        method: B9("notifications/roots/list_changed")
    }), poG = UZ([T41, p40, gv3, e40, ey3, sy3, hy3, gy3, my3, cy3, iy3, wBA, zjA, S41, y41, v41]), coG = UZ([_41, P41, j41, mv3, FjA]), loG = UZ([cu, UjA, Q60, _IA, Z60, x41, k41, lu]), ioG = UZ([T41, A60, b41, G60, S41, y41, v41]), noG = UZ([_41, P41, Vv3, ay3, dy3, Iv3, Zv3, FjA, kv3]), aoG = UZ([cu, c40, B60, t40, EjA, $BA, i40, UBA, A$, CjA, x41, k41, lu]);
    w9 = class w9 extends Error {
        constructor(A, Q, B) {
            super(`MCP error ${A}: ${Q}`);
            this.code = A, this.data = B, this.name = "McpError"
        }
        static fromError(A, Q, B) {
            if (A === E4.UrlElicitationRequired && B) {
                let G = B;
                if (G.elicitations) return new BlB(G.elicitations, Q)
            }
            return new w9(A, Q, B)
        }
    };
    BlB = class BlB extends w9 {
        constructor(A, Q = `URL elicitation${A.length>1?"s":""} required`) {
            super(E4.UrlElicitationRequired, Q, {
                elicitations: A
            })
        }
        get elicitations() {
            var A, Q;
            return (Q = (A = this.data) === null || A === void 0 ? void 0 : A.elicitations) !== null && Q !== void 0 ? Q : []
        }
    }
});

