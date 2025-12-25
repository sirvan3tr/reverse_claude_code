async function* coreApiCall(A, Q, B, G, Z, Y) {
  // Check for off-switch feature flag
  if (
    !zB() &&
    (
      await iy("tengu-off-switch", {
        activated: !1,
      })
    ).activated &&
    UZA(Y.model)
  ) {
    n("tengu_off_switch_query", {});
    yield cY0(Error(y2A), Y.model);
    return;
  }

  // Resolve model name (handle Bedrock inference profiles)
  let model =
    x4() === "bedrock" && Y.model.includes("application-inference-profile")
      ? (await IrA(Y.model)) ?? Y.model
      : Y.model;

  // Build tool schemas
  _G("query_tool_schema_build_start");
  let sdkBetas = wiQ(Y.model, Y.sdkBetas);
  let isToolSearchEnabled = rv();
  let toolSearchBeta = isToolSearchEnabled ? UiQ() : null;

  if (toolSearchBeta && x4() !== "bedrock") {
    if (!sdkBetas.includes(toolSearchBeta)) {
      sdkBetas.push(toolSearchBeta);
    }
  }
  // Load tool schemas (with deferred loading for MCP tools if tool search is enabled)
  let toolSchemas = await Promise.all(
    G.map((tool) =>
      HX1(tool, {
        getToolPermissionContext: Y.getToolPermissionContext,
        tools: G,
        agents: Y.agents,
        model: Y.model,
        betas: sdkBetas,
        deferLoading: isToolSearchEnabled && (tool.isMcp === !0 || lY7(tool)),
      })
    )
  );

  if (isToolSearchEnabled) {
    let mcpToolCount = G.filter((tool) => tool.isMcp).length;
    k(`Tool search enabled: ${mcpToolCount} MCP tools will be deferred`);
  }

  _G("query_tool_schema_build_end");
  n("tengu_api_before_normalize", {
    preNormalizedMessageCount: A.length,
  });

  // Normalize messages for API
  _G("query_message_normalization_start");
  let normalizedMessages = GJ(A, G);
  _G("query_message_normalization_end");
  n("tengu_api_after_normalize", {
    postNormalizedMessageCount: normalizedMessages.length,
  });

  // Calculate message tokens and build system prompt
  let messageTokens = czB(normalizedMessages);
  Q = [
    pzB(messageTokens),
    K11({
      isNonInteractive: Y.isNonInteractiveSession,
      hasAppendSystemPrompt: Y.hasAppendSystemPrompt,
    }),
    ...Q,
    jW9(Y.mcpTools),
  ].filter(Boolean);
  my2(Q);

  // Prepare API request parameters
  let enablePromptCaching = Y.enablePromptCaching ?? WD1(Y.model);
  let systemPromptForAPI = nY7(Q, enablePromptCaching);
  let hasBetas = sdkBetas.length > 0;
  let allToolSchemas = [...toolSchemas, ...(Y.extraToolSchemas ?? [])];
  let debugInfo = HD()
    ? {
        systemPrompt: Q.join(`

`),
        querySource: Y.querySource,
        tools: JSON.stringify(allToolSchemas),
      }
    : void 0;
  let llmSpan = yO2(Y.model, debugInfo, normalizedMessages);
  // Log query metadata
  Y.getToolPermissionContext().then((permissionContext) => {
    Yv2({
      model: Y.model,
      messagesLength: JSON.stringify([
        ...systemPromptForAPI,
        ...normalizedMessages,
        ...toolSchemas,
        ...(Y.extraToolSchemas ?? []),
      ]).length,
      temperature: Y.temperatureOverride ?? 1,
      betas: hasBetas ? sdkBetas : [],
      permissionMode: permissionContext.mode,
      querySource: Y.querySource,
      queryTracking: Y.queryTracking,
    });
  });

  // Initialize timing and state variables
  let startTimeIncludingRetries = Date.now();
  let startTime = Date.now();
  let attemptNumber = 0;
  let streamResponse = void 0;

  // Function to build request parameters
  let buildRequestParams = (retryContext) => {
    let thinkingBudget = retryContext.maxTokensOverride
      ? Math.min(B, retryContext.maxTokensOverride - 1)
      : B;
    let bedrockBetas =
      x4() === "bedrock"
        ? [
            ...gg1(retryContext.model),
            ...(toolSearchBeta ? [toolSearchBeta] : []),
          ]
        : [];
    let taskIntensityParams = Z91(bedrockBetas);
    dY7(Y.taskIntensityOverride, taskIntensityParams, sdkBetas);

    let thinkingConfig =
      B > 0
        ? {
            budget_tokens: thinkingBudget,
            type: "enabled",
          }
        : void 0;
    let hasThinking = B > 0;
    let contextManagement = hzB({
      hasThinking: hasThinking,
    });
    let maxTokens =
      retryContext?.maxTokensOverride ||
      Y.maxOutputTokensOverride ||
      Math.max(B + 1, kH0(Y.model));
    let enableCachingForModel =
      Y.enablePromptCaching ?? WD1(retryContext.model);

    return {
      model: Jg(Y.model),
      messages: iY7(normalizedMessages, enableCachingForModel),
      system: systemPromptForAPI,
      tools: [...toolSchemas, ...(Y.extraToolSchemas ?? [])],
      tool_choice: Y.toolChoice,
      ...(hasBetas
        ? {
            betas: sdkBetas,
          }
        : {}),
      metadata: Ja(),
      max_tokens: maxTokens,
      thinking: thinkingConfig,
      ...(contextManagement && hasBetas && sdkBetas.includes(WcA)
        ? {
            context_management: contextManagement,
          }
        : {}),
      ...taskIntensityParams,
    };
  };

  // Initialize streaming state
  let assistantMessages = [];
  let timeToFirstToken = 0;
  let partialMessage = void 0;
  let contentBlocks = [];
  let usage = Y_;
  let costUSD = 0;
  let stopReason = null;
  let didFallBackToNonStreaming = !1;
  let maxTokens = 0;
  let responseHeaders = void 0;
  let unusedVariable = void 0;
  try {
    // Create API client with retry logic
    _G("query_client_creation_start");
    let clientGenerator = d71(
      () =>
        oC({
          maxRetries: 0,
          model: Y.model,
          fetchOverride: Y.fetchOverride,
        }),
      async (client, attempt, retryContext) => {
        attemptNumber = attempt;
        startTime = Date.now();
        let requestParams = buildRequestParams(retryContext);
        wE1(requestParams, Y.querySource);
        maxTokens = requestParams.max_tokens;
        return client.beta.messages.stream(requestParams, {
          signal: Z,
        });
      },
      {
        model: Y.model,
        fallbackModel: Y.fallbackModel,
        maxThinkingTokens: B,
        signal: Z,
      }
    );

    // Yield system messages from client creation
    let clientResult;
    do {
      clientResult = await clientGenerator.next();
      if (!(clientResult.value instanceof _0A)) {
        yield clientResult.value;
      }
    } while (!clientResult.done);

    // Initialize streaming state
    streamResponse = clientResult.value;
    _G("query_client_creation_end");
    assistantMessages.length = 0;
    timeToFirstToken = 0;
    partialMessage = void 0;
    contentBlocks.length = 0;
    usage = Y_;
    _G("query_api_request_sent");

    if (!Y.agentId) {
      k9A("api_request_sent");
    }
    try {
      // Track streaming stalls
      let isFirstChunk = !0;
      let lastEventTime = null;
      let stallThresholdMs = 30000;
      let totalStallTimeMs = 0;
      let stallCount = 0;

      // Process streaming events
      for await (let streamEvent of streamResponse) {
        let currentTime = Date.now();

        // Detect streaming stalls
        if (lastEventTime !== null) {
          let timeSinceLastEvent = currentTime - lastEventTime;
          if (timeSinceLastEvent > stallThresholdMs) {
            stallCount++;
            totalStallTimeMs += timeSinceLastEvent;
            k(
              `Streaming stall detected: ${(timeSinceLastEvent / 1000).toFixed(
                1
              )}s gap between events (stall #${stallCount})`,
              {
                level: "warn",
              }
            );
            n("tengu_streaming_stall", {
              stall_duration_ms: timeSinceLastEvent,
              stall_count: stallCount,
              total_stall_time_ms: totalStallTimeMs,
              event_type: streamEvent.type,
              model: Y.model,
              request_id: streamResponse.request_id ?? "unknown",
            });
          }
        }

        lastEventTime = currentTime;

        // Handle first chunk
        if (isFirstChunk) {
          k("Stream started - received first chunk");
          _G("query_first_chunk_received");
          if (!Y.agentId) {
            k9A("first_chunk");
          }
          Qe2();
          isFirstChunk = !1;
        }
        // Handle different stream event types
        switch (streamEvent.type) {
          case "message_start": {
            partialMessage = streamEvent.message;
            timeToFirstToken = Date.now() - startTime;
            usage = pkA(usage, streamEvent.message.usage);
            break;
          }

          case "content_block_start":
            // Initialize content block based on type
            switch (streamEvent.content_block.type) {
              case "tool_use":
                contentBlocks[streamEvent.index] = {
                  ...streamEvent.content_block,
                  input: "",
                };
                break;
              case "server_tool_use":
                contentBlocks[streamEvent.index] = {
                  ...streamEvent.content_block,
                  input: "",
                };
                break;
              case "text":
                contentBlocks[streamEvent.index] = {
                  ...streamEvent.content_block,
                  text: "",
                };
                break;
              case "thinking":
                contentBlocks[streamEvent.index] = {
                  ...streamEvent.content_block,
                  thinking: "",
                };
                break;
              default:
                contentBlocks[streamEvent.index] = {
                  ...streamEvent.content_block,
                };
                break;
            }
            break;
          case "content_block_delta": {
            // Accumulate deltas into content blocks
            let contentBlock = contentBlocks[streamEvent.index];
            if (!contentBlock) {
              n("tengu_streaming_error", {
                error_type: "content_block_not_found_delta",
                part_type: streamEvent.type,
                part_index: streamEvent.index,
              });
              throw RangeError("Content block not found");
            }

            switch (streamEvent.delta.type) {
              case "citations_delta":
                break;

              case "input_json_delta":
                if (
                  contentBlock.type !== "tool_use" &&
                  contentBlock.type !== "server_tool_use"
                ) {
                  n("tengu_streaming_error", {
                    error_type: "content_block_type_mismatch_input_json",
                    expected_type: "tool_use",
                    actual_type: contentBlock.type,
                  });
                  throw Error("Content block is not a input_json block");
                }
                if (typeof contentBlock.input !== "string") {
                  n("tengu_streaming_error", {
                    error_type: "content_block_input_not_string",
                    input_type: typeof contentBlock.input,
                  });
                  throw Error("Content block input is not a string");
                }
                contentBlock.input += streamEvent.delta.partial_json;
                break;

              case "text_delta":
                if (contentBlock.type !== "text") {
                  n("tengu_streaming_error", {
                    error_type: "content_block_type_mismatch_text",
                    expected_type: "text",
                    actual_type: contentBlock.type,
                  });
                  throw Error("Content block is not a text block");
                }
                contentBlock.text += streamEvent.delta.text;
                break;

              case "signature_delta":
                if (contentBlock.type !== "thinking") {
                  n("tengu_streaming_error", {
                    error_type:
                      "content_block_type_mismatch_thinking_signature",
                    expected_type: "thinking",
                    actual_type: contentBlock.type,
                  });
                  throw Error("Content block is not a thinking block");
                }
                contentBlock.signature = streamEvent.delta.signature;
                break;

              case "thinking_delta":
                if (contentBlock.type !== "thinking") {
                  n("tengu_streaming_error", {
                    error_type: "content_block_type_mismatch_thinking_delta",
                    expected_type: "thinking",
                    actual_type: contentBlock.type,
                  });
                  throw Error("Content block is not a thinking block");
                }
                contentBlock.thinking += streamEvent.delta.thinking;
                break;
            }
            break;
          }
          case "content_block_stop": {
            // Complete a content block and yield assistant message
            let completedBlock = contentBlocks[streamEvent.index];
            if (!completedBlock) {
              n("tengu_streaming_error", {
                error_type: "content_block_not_found_stop",
                part_type: streamEvent.type,
                part_index: streamEvent.index,
              });
              throw RangeError("Content block not found");
            }
            if (!partialMessage) {
              n("tengu_streaming_error", {
                error_type: "partial_message_not_found",
                part_type: streamEvent.type,
              });
              throw Error("Message not found");
            }

            let assistantMessage = {
              message: {
                ...partialMessage,
                content: cq0([completedBlock], G, Y.agentId),
              },
              requestId: streamResponse.request_id ?? void 0,
              type: "assistant",
              uuid: PW9(),
              timestamp: new Date().toISOString(),
              ...{},
            };
            assistantMessages.push(assistantMessage);
            yield assistantMessage;
            break;
          }

          case "message_delta": {
            // Update usage and stop reason
            usage = pkA(usage, streamEvent.usage);
            stopReason = streamEvent.delta.stop_reason;
            let cost = zrA(model, usage);
            HrA(cost, usage, Y.model);
            costUSD += cost;

            // Yield stop reason message if applicable
            let stopReasonMessage = KY2(streamEvent.delta.stop_reason, Y.model);
            if (stopReasonMessage) {
              yield stopReasonMessage;
            }

            // Handle max tokens reached
            if (stopReason === "max_tokens") {
              n("tengu_max_tokens_reached", {
                max_tokens: maxTokens,
              });
              yield eJ({
                content: `${SV}: Claude's response exceeded the ${maxTokens} output token maximum. To configure this behavior, set the CLAUDE_CODE_MAX_OUTPUT_TOKENS environment variable.`,
              });
            }

            // Handle context window exceeded
            if (stopReason === "model_context_window_exceeded") {
              n("tengu_context_window_exceeded", {
                max_tokens: maxTokens,
                output_tokens: usage.output_tokens,
              });
              yield eJ({
                content: `${SV}: The model has reached its context window limit.`,
              });
            }
            break;
          }

          case "message_stop":
            break;
        }

        // Yield raw stream event
        yield {
          type: "stream_event",
          event: streamEvent,
        };
      }
      // Log streaming stall summary if any stalls occurred
      if (stallCount > 0) {
        k(
          `Streaming completed with ${stallCount} stall(s), total stall time: ${(
            totalStallTimeMs / 1000
          ).toFixed(1)}s`,
          {
            level: "warn",
          }
        );
        n("tengu_streaming_stall_summary", {
          stall_count: stallCount,
          total_stall_time_ms: totalStallTimeMs,
          model: Y.model,
          request_id: streamResponse.request_id ?? "unknown",
        });
      }

      // Extract response headers
      let httpResponse = (await streamResponse.withResponse()).response;
      mY0(httpResponse.headers);
      responseHeaders = httpResponse.headers;
    } catch (streamError) {
      // Handle streaming errors
      if (streamError instanceof LX) {
        if (Z.aborted) {
          k(
            `Streaming aborted by user: ${
              streamError instanceof Error
                ? streamError.message
                : String(streamError)
            }`
          );
          throw streamError;
        } else {
          k(`Streaming timeout (SDK abort): ${streamError.message}`, {
            level: "error",
          });
          throw new Ov({
            message: "Request timed out",
          });
        }
      }

      // Fallback to non-streaming mode
      k(
        `Error streaming, falling back to non-streaming mode: ${
          streamError instanceof Error
            ? streamError.message
            : String(streamError)
        }`,
        {
          level: "error",
        }
      );
      didFallBackToNonStreaming = !0;

      if (Y.onStreamingFallback) {
        Y.onStreamingFallback();
      }

      n("tengu_streaming_fallback_to_non_streaming", {
        model: Y.model,
        error:
          streamError instanceof Error ? streamError.name : String(streamError),
        attemptNumber: attemptNumber,
        maxOutputTokens: maxTokens,
        maxThinkingTokens: B,
      });
      // Create non-streaming client and make request
      let nonStreamingClientGenerator = d71(
        () =>
          oC({
            maxRetries: 0,
            model: Y.model,
          }),
        async (client, attempt, retryContext) => {
          attemptNumber = attempt;
          let requestParams = buildRequestParams(retryContext);
          wE1(requestParams, Y.querySource);
          maxTokens = requestParams.max_tokens;
          let nonStreamingParams = oY7(requestParams, aY7);
          return await client.beta.messages.create({
            ...nonStreamingParams,
            model: Jg(nonStreamingParams.model),
            temperature: Y.temperatureOverride ?? 1,
          });
        },
        {
          model: Y.model,
          maxThinkingTokens: B,
          signal: Z,
        }
      );

      // Yield system messages from non-streaming client creation
      let nonStreamingClientResult;
      do {
        nonStreamingClientResult = await nonStreamingClientGenerator.next();
        if (nonStreamingClientResult.value.type === "system") {
          yield nonStreamingClientResult.value;
        }
      } while (!nonStreamingClientResult.done);

      // Convert non-streaming response to assistant message format
      let nonStreamingMessage = {
        message: {
          ...nonStreamingClientResult.value,
          content: cq0(nonStreamingClientResult.value.content, G, Y.agentId),
        },
        requestId: streamResponse?.request_id ?? void 0,
        type: "assistant",
        uuid: PW9(),
        timestamp: new Date().toISOString(),
        ...{},
      };
      assistantMessages.push(nonStreamingMessage);
      yield nonStreamingMessage;
    }
  } catch (outerError) {
    // Handle errors in non-streaming fallback
    k(
      `Error in non-streaming fallback: ${
        outerError instanceof Error ? outerError.message : String(outerError)
      }`,
      {
        level: "error",
      }
    );

    // Extract error and model from retry context if applicable
    let actualError = outerError;
    let errorModel = Y.model;
    if (outerError instanceof _o) {
      actualError = outerError.originalError;
      errorModel = outerError.retryContext.model;
    }

    if (actualError instanceof F9) {
      dY0(actualError);
    }

    // Extract request ID from various sources
    let requestId =
      streamResponse?.request_id ||
      (actualError instanceof F9 ? actualError.requestID : void 0) ||
      (actualError instanceof F9 ? actualError.error?.request_id : void 0);

    // Log error metrics
    Jv2({
      error: actualError,
      model: errorModel,
      messageCount: normalizedMessages.length,
      messageTokens: gK(normalizedMessages),
      durationMs: Date.now() - startTime,
      durationMsIncludingRetries: Date.now() - startTimeIncludingRetries,
      attempt: attemptNumber,
      requestId: requestId,
      didFallBackToNonStreaming: didFallBackToNonStreaming,
      queryTracking: Y.queryTracking,
      querySource: Y.querySource,
      llmSpan: llmSpan,
    });

    // Handle abort signal - don't yield error
    if (actualError instanceof LX) {
      JM0(streamResponse);
      return;
    }

    // Yield error message
    yield cY0(actualError, errorModel, {
      messages: A,
      messagesForAPI: normalizedMessages,
    });
    JM0(streamResponse);
    return;
  }
  // Log successful query metrics
  Y.getToolPermissionContext().then((permissionContext) => {
    Xv2({
      model:
        assistantMessages[0]?.message.model ?? partialMessage?.model ?? Y.model,
      preNormalizedModel: Y.model,
      usage: usage,
      start: startTime,
      startIncludingRetries: startTimeIncludingRetries,
      attempt: attemptNumber,
      messageCount: normalizedMessages.length,
      messageTokens: gK(normalizedMessages),
      requestId: streamResponse?.request_id ?? null,
      stopReason: stopReason,
      ttftMs: timeToFirstToken,
      didFallBackToNonStreaming: didFallBackToNonStreaming,
      querySource: Y.querySource,
      headers: responseHeaders,
      costUSD: costUSD,
      queryTracking: Y.queryTracking,
      permissionMode: permissionContext.mode,
      newMessages: assistantMessages,
      llmSpan: llmSpan,
    });
  });

  JM0(streamResponse);
}
