var QW1 = O(() => {
    o2();
    Tw();
    Kz();
    K2();
    mZ();
    AW1();
    $F0();
    yd2();
    N0();
    Q0();
    o0();
    _a5 = m.object({
        skill: m.string().describe('The skill name. E.g., "commit", "review-pr", or "pdf"'),
        args: m.string().optional().describe("Optional arguments for the skill")
    }), ja5 = m.object({
        success: m.boolean().describe("Whether the skill is valid"),
        commandName: m.string().describe("The name of the skill"),
        allowedTools: m.array(m.string()).optional().describe("Tools allowed by this skill"),
        model: m.string().optional().describe("Model override if specified")
    }), sr = {
        name: Oz,
        inputSchema: _a5,
        outputSchema: ja5,
        description: async ({
            skill: A
        }) => `Execute skill: ${A}`,
        prompt: async () => fy2(t1()),
        userFacingName: (A) => {
            if (A?.skill) return `/${A.skill}`;
            return Oz
        },
        isConcurrencySafe: () => !1,
        isEnabled: () => !0,
        isReadOnly: () => !1,
        async validateInput({
            skill: A
        }, Q) {
            let B = A.trim();
            if (!B) return {
                result: !1,
                message: `Invalid skill format: ${A}`,
                errorCode: 1
            };
            let G = B.startsWith("/");
            if (G) n("tengu_skill_tool_slash_prefix", {});
            let Z = G ? B.substring(1) : B,
                Y = await Lb(t1());
            if (!Y4A(Z, Y)) return {
                result: !1,
                message: `Unknown skill: ${Z}`,
                errorCode: 2
            };
            let J = wS(Z, Y);
            if (!J) return {
                result: !1,
                message: `Could not load skill: ${Z}`,
                errorCode: 3
            };
            if (J.disableModelInvocation) return {
                result: !1,
                message: `Skill ${Z} cannot be used with ${Oz} tool due to disable-model-invocation`,
                errorCode: 4
            };
            if (J.type !== "prompt") return {
                result: !1,
                message: `Skill ${Z} is not a prompt-based skill`,
                errorCode: 5
            };
            return {
                result: !0
            }
        },
        async checkPermissions({
            skill: A
        }, Q) {
            let B = A.trim(),
                G = B.startsWith("/") ? B.substring(1) : B,
                Y = (await Q.getAppState()).toolPermissionContext,
                J = await Lb(t1()),
                X = wS(G, J),
                I = (H) => {
                    if (H === A) return !0;
                    if (H.endsWith(":*")) {
                        let D = H.slice(0, -2);
                        return A.startsWith(D)
                    }
                    return !1
                },
                W = ES(Y, sr, "deny");
            for (let [H, D] of W.entries())
                if (I(H)) return {
                    behavior: "deny",
                    message: "Skill execution blocked by permission rules",
                    decisionReason: {
                        type: "rule",
                        rule: D
                    }
                };
            let K = ES(Y, sr, "allow");
            for (let [H, D] of K.entries())
                if (I(H)) return {
                    behavior: "allow",
                    updatedInput: {
                        skill: A
                    },
                    decisionReason: {
                        type: "rule",
                        rule: D
                    }
                };
            let V = [{
                type: "addRules",
                rules: [{
                    toolName: Oz,
                    ruleContent: A
                }],
                behavior: "allow",
                destination: "localSettings"
            }, {
                type: "addRules",
                rules: [{
                    toolName: Oz,
                    ruleContent: `${A}:*`
                }],
                behavior: "allow",
                destination: "localSettings"
            }];
            return {
                behavior: "ask",
                message: `Execute skill: ${G}`,
                decisionReason: void 0,
                suggestions: V,
                metadata: {
                    command: X
                }
            }
        },
        async call({
            skill: A,
            args: Q
        }, B, G, Z) {
            let Y = A.trim(),
                J = Y.startsWith("/") ? Y.substring(1) : Y,
                X = await Lb(t1()),
                I = wS(J, X),
                W = await Md2(J, Q || "", X, B);
            if (!W.shouldQuery) throw Error("Command processing failed");
            let K = W.allowedTools || [],
                V = W.model,
                H = W.maxThinkingTokens,
                D = va().has(J),
                F = I?.type === "prompt" && Ta5(I);
            n("tengu_skill_tool_invocation", {
                command_name: D || F ? J : "custom",
                ...!1
            });
            let z = kd2(Z, Oz),
                $ = vd2(W.messages.filter((M) => {
                    if (M.type === "progress") return !1;
                    if (M.type === "user" && "message" in M) {
                        let R = M.message.content;
                        if (typeof R === "string" && R.includes("<command-message>")) return !1
                    }
                    return !0
                }), z);
            k(`SkillTool returning ${$.length} newMessages for skill ${J}`), $.forEach((M, R) => {
                if (M.type === "user" && "message" in M) {
                    let j = typeof M.message.content === "string" ? M.message.content : JSON.stringify(M.message.content);
                    k(`  newMessage ${R+1}: ${j.substring(0,150)}...`)
                }
            });
            let L = $.filter((M) => M.type === "user" && ("message" in M)).map((M) => {
                    let R = M.message.content;
                    return typeof R === "string" ? R : JSON.stringify(R)
                }).join(`

`),
                N = I?.type === "prompt" && I.source ? `${I.source}:${J}` : J;
            return KP0(J, N, L), {
                data: {
                    success: !0,
                    commandName: J,
                    allowedTools: K.length > 0 ? K : void 0,
                    model: V
                },
                newMessages: $,
                contextModifier(M) {
                    let R = M;
                    if (K.length > 0) {
                        let j = R.getAppState;
                        R = {
                            ...R,
                            async getAppState() {
                                let P = await j();
                                return {
                                    ...P,
                                    toolPermissionContext: {
                                        ...P.toolPermissionContext,
                                        alwaysAllowRules: {
                                            ...P.toolPermissionContext.alwaysAllowRules,
                                            command: [...new Set([...P.toolPermissionContext.alwaysAllowRules.command || [], ...K])]
                                        }
                                    }
                                }
                            }
                        }
                    }
                    if (V) R = {
                        ...R,
                        options: {
                            ...R.options,
                            mainLoopModel: V
                        }
                    };
                    if (H !== void 0) R = {
                        ...R,
                        options: {
                            ...R.options,
                            maxThinkingTokens: H
                        }
                    };
                    return R
                }
            }
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            return {
                type: "tool_result",
                tool_use_id: Q,
                content: `Launching skill: ${A.commandName}`
            }
        },
        renderToolResultMessage: jd2,
        renderToolUseMessage: Td2,
        renderToolUseProgressMessage: Pd2,
        renderToolUseRejectedMessage: Sd2,
        renderToolUseErrorMessage: xd2
    }
});

