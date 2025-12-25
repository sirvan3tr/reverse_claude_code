var $r = O(() => {
  // Initialize dependencies
  N0();
  F8();
  K91();
  i9();
  K2();
  o0();
  fu();
  NT2();
  d2A();
  NY();
  lY();
  HQ();
  q2A();
  Eo();
  vPA();
  c1();
  Q0();
  iZ0();
  VP2();
  bw();
  UP2();

  // Define the file edit tool
  qz = {
    name: j3,
    strict: !0,
    async description() {
      return "A tool for editing files";
    },
    async prompt() {
      return qT2;
    },
    userFacingName: HP2,
    getToolUseSummary: DP2,
    isEnabled() {
      return !0;
    },
    inputSchema: a52,
    outputSchema: o52,
    isConcurrencySafe() {
      return !1;
    },
    isReadOnly() {
      return !1;
    },
    getPath(input) {
      return input.file_path;
    },
    async checkPermissions(input, context) {
      let appState = await context.getAppState();
      return S2A(qz, input, appState.toolPermissionContext);
    },
    renderToolUseMessage: FP2,
    renderToolUseProgressMessage: EP2,
    renderToolResultMessage: zP2,
    renderToolUseRejectedMessage: CP2,
    renderToolUseErrorMessage: $P2,
    async validateInput(
      {
        file_path: filePath,
        old_string: oldString,
        new_string: newString,
        replace_all: replaceAll = !1,
      },
      context
    ) {
      // Check if old_string and new_string are the same
      if (oldString === newString) {
        return {
          result: !1,
          behavior: "ask",
          message:
            "No changes to make: old_string and new_string are exactly the same.",
          errorCode: 1,
        };
      }

      // Resolve file path (absolute or relative)
      let resolvedPath = gJ1(filePath) ? filePath : iy5(t1(), filePath);
      let appState = await context.getAppState();

      // Check permissions
      if (
        wF(resolvedPath, appState.toolPermissionContext, "edit", "deny") !==
        null
      ) {
        return {
          result: !1,
          behavior: "ask",
          message:
            "File is in a directory that is denied by your permission settings.",
          errorCode: 2,
        };
      }

      let fs = jA();

      // Handle file creation case (old_string is empty)
      if (fs.existsSync(resolvedPath) && oldString === "") {
        // Check if file is not empty
        if (
          fs
            .readFileSync(resolvedPath, {
              encoding: wE(resolvedPath),
            })
            .replaceAll(
              `\r
`,
              `
`
            )
            .trim() !== ""
        ) {
          return {
            result: !1,
            behavior: "ask",
            message: "Cannot create new file - file already exists.",
            errorCode: 3,
          };
        }
        return {
          result: !0,
        };
      }

      // Allow creating new file if it doesn't exist and old_string is empty
      if (!fs.existsSync(resolvedPath) && oldString === "") {
        return {
          result: !0,
        };
      }

      // File doesn't exist but old_string is not empty
      if (!fs.existsSync(resolvedPath)) {
        let suggestedPath = F91(resolvedPath);
        let errorMessage = "File does not exist.";
        let currentWorkingDir = t1();
        let projectRoot = nQ();

        if (currentWorkingDir !== projectRoot) {
          errorMessage += ` Current working directory: ${currentWorkingDir}`;
        }
        if (suggestedPath) {
          errorMessage += ` Did you mean ${suggestedPath}?`;
        }
        return {
          result: !1,
          behavior: "ask",
          message: errorMessage,
          errorCode: 4,
        };
      }
      // Check if file is a Jupyter Notebook
      if (resolvedPath.endsWith(".ipynb")) {
        return {
          result: !1,
          behavior: "ask",
          message: `File is a Jupyter Notebook. Use the ${lM} to edit this file.`,
          errorCode: 5,
        };
      }

      // Check if file has been read
      let readFileState = context.readFileState.get(resolvedPath);
      if (!readFileState) {
        return {
          result: !1,
          behavior: "ask",
          message:
            "File has not been read yet. Read it first before writing to it.",
          meta: {
            isFilePathAbsolute: String(gJ1(filePath)),
          },
          errorCode: 6,
        };
      }

      // Check if file has been modified since it was read
      if (readFileState) {
        if (Ew(resolvedPath) > readFileState.timestamp) {
          return {
            result: !1,
            behavior: "ask",
            message:
              "File has been modified since read, either by the user or by a linter. Read it again before attempting to write it.",
            errorCode: 7,
          };
        }
      }

      // Read file contents and normalize line endings
      let fileContents = fs
        .readFileSync(resolvedPath, {
          encoding: wE(resolvedPath),
        })
        .replaceAll(
          `\r
`,
          `
`
        );

      // Find the actual string to replace (may differ from old_string due to normalization)
      let actualOldString = m2A(fileContents, oldString);
      if (!actualOldString) {
        return {
          result: !1,
          behavior: "ask",
          message: `String to replace not found in file.
String: ${oldString}`,
          meta: {
            isFilePathAbsolute: String(gJ1(filePath)),
          },
          errorCode: 8,
        };
      }

      // Check for multiple matches if replace_all is false
      let matchCount = fileContents.split(actualOldString).length - 1;
      if (matchCount > 1 && !replaceAll) {
        return {
          result: !1,
          behavior: "ask",
          message: `Found ${matchCount} matches of the string to replace, but replace_all is false. To replace all occurrences, set replace_all to true. To replace only one occurrence, please provide more context to uniquely identify the instance.
String: ${oldString}`,
          meta: {
            isFilePathAbsolute: String(gJ1(filePath)),
            actualOldString: actualOldString,
          },
          errorCode: 9,
        };
      }

      // Validate the edit operation
      let validationError = KP2(resolvedPath, fileContents, () => {
        return replaceAll
          ? fileContents.replaceAll(actualOldString, newString)
          : fileContents.replace(actualOldString, newString);
      });
      if (validationError !== null) {
        return validationError;
      }

      return {
        result: !0,
        meta: {
          actualOldString: actualOldString,
        },
      };
    },
    inputsEquivalent(input1, input2) {
      return oY2(
        {
          file_path: input1.file_path,
          edits: [
            {
              old_string: input1.old_string,
              new_string: input1.new_string,
              replace_all: input1.replace_all ?? !1,
            },
          ],
        },
        {
          file_path: input2.file_path,
          edits: [
            {
              old_string: input2.old_string,
              new_string: input2.new_string,
              replace_all: input2.replace_all ?? !1,
            },
          ],
        }
      );
    },
    async call(
      {
        file_path: filePath,
        old_string: oldString,
        new_string: newString,
        replace_all: replaceAll = !1,
      },
      {
        readFileState: readFileState,
        userModified: userModified,
        updateFileHistoryState: updateFileHistoryState,
      },
      context,
      toolUse
    ) {
      let fs = jA();
      let resolvedPath = q4(filePath);

      // Notify that file is about to be edited
      await Om.beforeFileEdited(resolvedPath);

      // Read current file contents or use empty string if file doesn't exist
      let currentFileContents = fs.existsSync(resolvedPath)
        ? WF(resolvedPath)
        : "";

      // Verify file hasn't been modified since it was read
      if (fs.existsSync(resolvedPath)) {
        let fileModificationTime = Ew(resolvedPath);
        let fileState = readFileState.get(resolvedPath);
        if (!fileState || fileModificationTime > fileState.timestamp) {
          throw Error(
            "File has been unexpectedly modified. Read it again before attempting to write it."
          );
        }
      }

      // Update file history if enabled
      if (oG()) {
        await CKA(updateFileHistoryState, resolvedPath, toolUse.uuid);
      }

      // Find actual old string in file (may differ due to normalization)
      let actualOldString = m2A(currentFileContents, oldString) || oldString;

      // Generate patch and updated file contents
      let { patch: structuredPatch, updatedFile: updatedFileContents } = GG1({
        filePath: resolvedPath,
        fileContents: currentFileContents,
        oldString: actualOldString,
        newString: newString,
        replaceAll: replaceAll,
      });

      // Create directory if it doesn't exist
      let directoryPath = ly5(resolvedPath);
      fs.mkdirSync(directoryPath);

      // Determine line ending and encoding
      let lineEnding = fs.existsSync(resolvedPath) ? x2A(resolvedPath) : "LF";
      let encoding = fs.existsSync(resolvedPath) ? wE(resolvedPath) : "utf8";

      // Write file
      SKA(resolvedPath, updatedFileContents, encoding, lineEnding);

      // Notify LSP server of file changes
      let lspClient = _m();
      if (lspClient) {
        X71(`file://${resolvedPath}`);
        lspClient
          .changeFile(resolvedPath, updatedFileContents)
          .catch((error) => {
            k(
              `LSP: Failed to notify server of file change for ${resolvedPath}: ${error.message}`
            );
            t(error);
          });
        lspClient.saveFile(resolvedPath).catch((error) => {
          k(
            `LSP: Failed to notify server of file save for ${resolvedPath}: ${error.message}`
          );
          t(error);
        });
      }

      // Update read file state
      readFileState.set(resolvedPath, {
        content: updatedFileContents,
        timestamp: Ew(resolvedPath),
        offset: void 0,
        limit: void 0,
      });

      // Log if editing CLAUDE.md file
      if (resolvedPath.endsWith(`${ny5}CLAUDE.md`)) {
        n("tengu_write_claudemd", {});
      }

      // Return result
      return (
        z_A(structuredPatch),
        ev({
          operation: "edit",
          tool: "FileEditTool",
          filePath: resolvedPath,
        }),
        {
          data: {
            filePath: filePath,
            oldString: actualOldString,
            newString: newString,
            originalFile: currentFileContents,
            structuredPatch: structuredPatch,
            userModified: userModified ?? !1,
            replaceAll: replaceAll,
          },
        }
      );
    },
    mapToolResultToToolResultBlockParam(
      {
        filePath: filePath,
        originalFile: originalFile,
        oldString: oldString,
        newString: newString,
        userModified: userModified,
        replaceAll: replaceAll,
      },
      toolUseId
    ) {
      // Build user modification notice if applicable
      let userModificationNotice = userModified
        ? ".  The user modified your proposed changes before accepting them. "
        : "";

      // If replace_all was used, show summary message
      if (replaceAll) {
        return {
          tool_use_id: toolUseId,
          type: "tool_result",
          content: `The file ${filePath} has been updated${userModificationNotice}. All occurrences of '${oldString}' were successfully replaced with '${newString}'.`,
        };
      }

      // If optimization is enabled, show simple message
      if (pG("tengu_file_edit_optimization", "enabled", !1)) {
        return {
          tool_use_id: toolUseId,
          type: "tool_result",
          content: `The file ${filePath} has been updated successfully${userModificationNotice}.`,
        };
      }

      // Generate snippet showing the edit
      let { snippet: editSnippet, startLine: snippetStartLine } = iY2(
        originalFile || "",
        oldString,
        newString
      );

      return {
        tool_use_id: toolUseId,
        type: "tool_result",
        content: `The file ${filePath} has been updated${userModificationNotice}. Here's the result of running \`cat -n\` on a snippet of the edited file:
${Wa({ content: editSnippet, startLine: snippetStartLine })}`,
      };
    },
  };
});
