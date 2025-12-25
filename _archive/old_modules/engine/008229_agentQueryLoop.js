/**
 * Core agent query loop that orchestrates the conversation flow with an LLM.
 *
 * This async generator function implements the main agent loop that:
 * 1. Compacts message history to manage token usage
 * 2. Streams LLM responses and collects assistant messages
 * 3. Executes tools requested by the assistant (streaming or non-streaming)
 * 4. Processes attachments and queued commands
 * 5. Recursively continues the loop with updated context
 *
 * The function yields events and messages as they are generated, allowing
 * for real-time streaming of responses. It handles model fallback, error
 * recovery, user interruptions, and automatically stops when no tools
 * are requested (indicating a final response).
 *
 * @param {Object} params - Function parameters
 * @param {Array} params.messages - Conversation messages to process
 * @param {string} params.systemPrompt - System prompt for the LLM
 * @param {Object} params.userContext - User context information
 * @param {Object} params.systemContext - System context information
 * @param {boolean} params.canUseTool - Whether tools can be used
 * @param {Object} params.toolUseContext - Context for tool execution
 * @param {Object} params.autoCompactTracking - Tracking for message compaction
 * @param {string} params.fallbackModel - Fallback model name if primary fails
 * @param {boolean} params.stopHookActive - Whether stop hooks are active
 * @param {string} params.querySource - Source of the query (e.g., "cli")
 * @param {number} params.maxOutputTokensOverride - Override for max output tokens
 * @yields {Object} Stream events and messages (compacted messages, assistant responses, tool results, attachments)
 */
async function* agentQueryLoop({
  messages: A,
  systemPrompt: Q,
  userContext: B,
  systemContext: G,
  canUseTool: Z,
  toolUseContext: Y,
  autoCompactTracking: J,
  fallbackModel: X,
  stopHookActive: I,
  querySource: W,
  maxOutputTokensOverride: K,
}) {
  let sdkBetas = Y.options.sdkBetas;

  // Emit stream request start event
  if (
    (yield {
      type: "stream_request_start",
    },
    !Y.agentId)
  ) {
    k9A("query_started");
  }

  // Initialize or update query tracking
  let queryTracking = Y.queryTracking
    ? {
        chainId: Y.queryTracking.chainId,
        depth: Y.queryTracking.depth + 1,
      }
    : {
        chainId: Fv2(),
        depth: 0,
      };
  let chainId = queryTracking.chainId;

  Y = {
    ...Y,
    queryTracking: queryTracking,
  };

  // Process messages and check for compaction
  let processedMessages = QS(A);
  let autoCompactTracking = J;
  let compactionInfo = await Vd(processedMessages, void 0, Y);

  if (
    ((processedMessages = compactionInfo.messages),
    compactionInfo.compactionInfo?.systemMessage)
  ) {
    yield compactionInfo.compactionInfo.systemMessage;
  }

  // Attempt message compaction
  let { compactionResult: compactionResult } = await CT2(
    processedMessages,
    Y,
    W
  );

  if (compactionResult) {
    let {
      preCompactTokenCount: preCompactTokenCount,
      postCompactTokenCount: postCompactTokenCount,
      compactionUsage: compactionUsage,
    } = compactionResult;

    // Log compaction success
    if (
      (n("tengu_auto_compact_succeeded", {
        originalMessageCount: A.length,
        compactedMessageCount:
          compactionResult.summaryMessages.length +
          compactionResult.attachments.length +
          compactionResult.hookResults.length,
        preCompactTokenCount: preCompactTokenCount,
        postCompactTokenCount: postCompactTokenCount,
        compactionInputTokens: compactionUsage?.input_tokens,
        compactionOutputTokens: compactionUsage?.output_tokens,
        compactionCacheReadTokens:
          compactionUsage?.cache_read_input_tokens ?? 0,
        compactionCacheCreationTokens:
          compactionUsage?.cache_creation_input_tokens ?? 0,
        compactionTotalTokens: compactionUsage
          ? compactionUsage.input_tokens +
            (compactionUsage.cache_creation_input_tokens ?? 0) +
            (compactionUsage.cache_read_input_tokens ?? 0) +
            compactionUsage.output_tokens
          : 0,
        queryChainId: chainId,
        queryDepth: queryTracking.depth,
      }),
      !autoCompactTracking?.compacted)
    ) {
      autoCompactTracking = {
        compacted: !0,
        turnId: Fv2(),
        turnCounter: 0,
      };
    }

    // Yield compacted messages
    let compactedMessages = [
      compactionResult.boundaryMarker,
      ...compactionResult.summaryMessages,
      ...compactionResult.attachments,
      ...compactionResult.hookResults,
      ...(compactionResult.messagesToKeep ?? []),
    ];
    for (let compactedMessage of compactedMessages) {
      yield compactedMessage;
    }
    processedMessages = compactedMessages;
  }

  Y = {
    ...Y,
    messages: processedMessages,
  };
  // Initialize collections for assistant messages and tool results
  let assistantMessages = [];
  let toolResults = [];

  // Initialize streaming tool executor if enabled
  let streamingToolExecutor = (await $X("tengu_streaming_tool_execution2"))
    ? new _F0(Y.options.tools, Z, Y)
    : null;

  // Get app state and determine model based on permissions
  let appState = await Y.getAppState();
  let permissionMode = appState.toolPermissionContext.mode;
  let model = D1A({
    permissionMode: permissionMode,
    mainLoopModel: Y.options.mainLoopModel,
    exceeds200kTokens: permissionMode === "plan" && c71(processedMessages),
  });

  // Combine system prompts
  let combinedSystemPrompt = dy2(Q, G);
  let fetchOverride = void 0;
  let shouldRetry = !0;
  try {
    // Main streaming loop with retry support for model fallback
    while (shouldRetry) {
      shouldRetry = !1;
      try {
        let hasStreamingFallback = !1;

        // Stream LLM response
        for await (let streamChunk of streamLLMResponse({
          messages: v9A(processedMessages, B),
          systemPrompt: combinedSystemPrompt,
          maxThinkingTokens: Y.options.maxThinkingTokens,
          tools: Y.options.tools,
          signal: Y.abortController.signal,
          options: {
            async getToolPermissionContext() {
              return (await Y.getAppState()).toolPermissionContext;
            },
            model: model,
            toolChoice: void 0,
            isNonInteractiveSession: Y.options.isNonInteractiveSession,
            fallbackModel: X,
            sdkBetas: sdkBetas,
            onStreamingFallback: () => {
              hasStreamingFallback = !0;
            },
            querySource: W,
            agents: Y.options.agentDefinitions.activeAgents,
            hasAppendSystemPrompt: !!Y.options.appendSystemPrompt,
            maxOutputTokensOverride: K,
            fetchOverride: fetchOverride,
            mcpTools: appState.mcp.tools,
            queryTracking: queryTracking,
            taskIntensityOverride: hH0(),
            agentId: Y.agentId,
          },
        })) {
          // Handle streaming fallback - tombstone orphaned messages
          if (hasStreamingFallback) {
            for (let orphanedMessage of assistantMessages) {
              yield {
                type: "tombstone",
                message: orphanedMessage,
              };
            }
            n("tengu_orphaned_messages_tombstoned", {
              orphanedMessageCount: assistantMessages.length,
              queryChainId: chainId,
              queryDepth: queryTracking.depth,
            });
            assistantMessages.length = 0;
          }

          // Yield chunk and collect assistant messages
          if ((yield streamChunk, streamChunk.type === "assistant")) {
            if ((assistantMessages.push(streamChunk), streamingToolExecutor)) {
              let toolUses = streamChunk.message.content.filter(
                (contentItem) => contentItem.type === "tool_use"
              );
              for (let toolUse of toolUses) {
                streamingToolExecutor.addTool(toolUse, streamChunk);
              }
            }
          }

          // Process completed tool results from streaming executor
          if (streamingToolExecutor) {
            for (let completedResult of streamingToolExecutor.getCompletedResults()) {
              if (completedResult.message) {
                yield completedResult.message;
                toolResults.push(
                  ...GJ([completedResult.message], Y.options.tools).filter(
                    (convertedMessage) => convertedMessage.type === "user"
                  )
                );
              }
            }
          }
        }
      } catch (streamError) {
        // Handle model fallback on error
        if (streamError instanceof m71 && X) {
          model = X;
          shouldRetry = !0;
          yield* kF0(assistantMessages, "Model fallback triggered");
          assistantMessages.length = 0;
          Y.options.mainLoopModel = X;
          n("tengu_model_fallback_triggered", {
            original_model: streamError.originalModel,
            fallback_model: X,
            entrypoint: "cli",
            queryChainId: chainId,
            queryDepth: queryTracking.depth,
          });
          yield eP(
            `Model fallback triggered: switching from ${streamError.originalModel} to ${streamError.fallbackModel}`,
            "info"
          );
          continue;
        }
        throw streamError;
      }
    }
  } catch (queryError) {
    // Handle query-level errors
    t(queryError instanceof Error ? queryError : Error(String(queryError)));
    let errorMessage =
      queryError instanceof Error ? queryError.message : String(queryError);
    n("tengu_query_error", {
      assistantMessages: assistantMessages.length,
      toolUses: assistantMessages.flatMap((assistantMessage) =>
        assistantMessage.message.content.filter(
          (contentItem) => contentItem.type === "tool_use"
        )
      ).length,
      queryChainId: chainId,
      queryDepth: queryTracking.depth,
    });
    yield* kF0(assistantMessages, errorMessage);
    yield myA({
      toolUse: !1,
    });
    OO("Query error", queryError);
    return;
  }
  // Save assistant messages if any were generated
  if (assistantMessages.length > 0) {
    Av2([...processedMessages, ...assistantMessages], Q, B, G, Y, W);
  }

  // Check for overly agreeable responses
  if (
    assistantMessages.some((assistantMessage) =>
      assistantMessage.message.content.some(
        (contentItem) => contentItem.type === "text" && sy2(contentItem.text)
      )
    )
  ) {
    n("tengu_model_response_keyword_detected", {
      is_overly_agreeable: !0,
      queryChainId: chainId,
      queryDepth: queryTracking.depth,
    });
  }

  // Handle user interruption
  if (Y.abortController.signal.aborted) {
    if (streamingToolExecutor) {
      for await (let remainingResult of streamingToolExecutor.getRemainingResults()) {
        if (remainingResult.message) {
          yield remainingResult.message;
        }
      }
    } else {
      yield* kF0(assistantMessages, "Interrupted by user");
    }
    yield myA({
      toolUse: !1,
    });
    return;
  }

  // Extract tool uses from assistant messages
  let toolUses = assistantMessages.flatMap((assistantMessage) =>
    assistantMessage.message.content.filter(
      (contentItem) => contentItem.type === "tool_use"
    )
  );

  // If no assistant messages or tool uses, finalize and return
  if (!assistantMessages.length || !toolUses.length) {
    yield* ag5(
      processedMessages,
      assistantMessages,
      Q,
      B,
      G,
      Z,
      Y,
      W,
      autoCompactTracking,
      X,
      I
    );
    yield* ng5(
      processedMessages,
      assistantMessages,
      Q,
      B,
      G,
      Z,
      Y,
      W,
      autoCompactTracking,
      X
    );
    return;
  }
  // Execute tools and collect results
  let hookStopped = !1;
  let updatedContext = Y;

  if (streamingToolExecutor) {
    // Use streaming tool executor
    n("tengu_streaming_tool_execution_used", {
      tool_count: toolUses.length,
      queryChainId: chainId,
      queryDepth: queryTracking.depth,
    });

    for await (let remainingResult of streamingToolExecutor.getRemainingResults()) {
      let toolResultMessage = remainingResult.message;
      if (!toolResultMessage) continue;

      if (
        (yield toolResultMessage,
        toolResultMessage &&
          toolResultMessage.type === "attachment" &&
          toolResultMessage.attachment.type === "hook_stopped_continuation")
      ) {
        hookStopped = !0;
      }
      toolResults.push(
        ...GJ([toolResultMessage], Y.options.tools).filter(
          (convertedMessage) => convertedMessage.type === "user"
        )
      );
    }

    updatedContext = {
      ...streamingToolExecutor.getUpdatedContext(),
      queryTracking: queryTracking,
    };
  } else {
    // Use non-streaming tool execution
    n("tengu_streaming_tool_execution_not_used", {
      tool_count: toolUses.length,
      queryChainId: chainId,
      queryDepth: queryTracking.depth,
    });

    for await (let toolExecutionResult of fF0(
      toolUses,
      assistantMessages,
      Z,
      Y
    )) {
      if (toolExecutionResult.message) {
        if (
          (yield toolExecutionResult.message,
          toolExecutionResult.message.type === "attachment" &&
            toolExecutionResult.message.attachment.type ===
              "hook_stopped_continuation")
        ) {
          hookStopped = !0;
        }
        toolResults.push(
          ...GJ([toolExecutionResult.message], Y.options.tools).filter(
            (convertedMessage) => convertedMessage.type === "user"
          )
        );
      }
      if (toolExecutionResult.newContext) {
        updatedContext = {
          ...toolExecutionResult.newContext,
          queryTracking: queryTracking,
        };
      }
    }
  }

  // Check for interruption after tool execution
  if (Y.abortController.signal.aborted) {
    yield myA({
      toolUse: !0,
    });
    return;
  }

  // Stop if hook stopped continuation
  if (hookStopped) return;
  // Track post-compaction turns
  if (autoCompactTracking?.compacted) {
    autoCompactTracking.turnCounter++;
    n("tengu_post_autocompact_turn", {
      turnId: autoCompactTracking.turnId,
      turnCounter: autoCompactTracking.turnCounter,
      queryChainId: chainId,
      queryDepth: queryTracking.depth,
    });
  }

  // Process queued commands and attachments
  let queuedCommands = [...(await updatedContext.getAppState()).queuedCommands];
  let pendingSteeringAttachments = [];

  n("tengu_query_before_attachments", {
    messagesForQueryCount: processedMessages.length,
    assistantMessagesCount: assistantMessages.length,
    toolResultsCount: toolResults.length,
    queryChainId: chainId,
    queryDepth: queryTracking.depth,
  });

  // Process attachments and collect steering attachments
  for await (let attachment of FHA(
    null,
    updatedContext,
    null,
    queuedCommands,
    [...processedMessages, ...assistantMessages, ...toolResults],
    W
  )) {
    if ((yield attachment, toolResults.push(attachment), UJ1(attachment))) {
      pendingSteeringAttachments.push(attachment);
    }
  }

  let fileChangeAttachmentCount = toolResults.filter(
    (toolResult) =>
      toolResult.type === "attachment" &&
      toolResult.attachment.type === "edited_text_file"
  ).length;

  n("tengu_query_after_attachments", {
    totalToolResultsCount: toolResults.length,
    fileChangeAttachmentCount: fileChangeAttachmentCount,
    queryChainId: chainId,
    queryDepth: queryTracking.depth,
  });

  // Update app state with queued commands
  eY2(queuedCommands, updatedContext.setAppState);

  // Prepare context for next iteration
  let newToolUseContext = {
    ...updatedContext,
    pendingSteeringAttachments:
      pendingSteeringAttachments.length > 0
        ? pendingSteeringAttachments
        : void 0,
    queryTracking: queryTracking,
  };

  // Recursively continue the query loop
  yield* agentQueryLoop({
    messages: [...processedMessages, ...assistantMessages, ...toolResults],
    systemPrompt: Q,
    userContext: B,
    systemContext: G,
    canUseTool: Z,
    toolUseContext: newToolUseContext,
    autoCompactTracking: autoCompactTracking,
    fallbackModel: X,
    stopHookActive: I,
    querySource: W,
  });
}
