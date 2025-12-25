function V27(A, Q) {
    let B = I27(Q).href,
        G = {
            line: A.line - 1,
            character: A.character - 1
        };
    switch (A.operation) {
        case "goToDefinition":
            return {
                method: "textDocument/definition", params: {
                    textDocument: {
                        uri: B
                    },
                    position: G
                }
            };
        case "findReferences":
            return {
                method: "textDocument/references", params: {
                    textDocument: {
                        uri: B
                    },
                    position: G,
                    context: {
                        includeDeclaration: !0
                    }
                }
            };
        case "hover":
            return {
                method: "textDocument/hover", params: {
                    textDocument: {
                        uri: B
                    },
                    position: G
                }
            };
        case "documentSymbol":
            return {
                method: "textDocument/documentSymbol", params: {
                    textDocument: {
                        uri: B
                    }
                }
            };
        case "workspaceSymbol":
            return {
                method: "workspace/symbol", params: {
                    query: ""
                }
            };
        case "goToImplementation":
            return {
                method: "textDocument/implementation", params: {
                    textDocument: {
                        uri: B
                    },
                    position: G
                }
            };
        case "prepareCallHierarchy":
            return {
                method: "textDocument/prepareCallHierarchy", params: {
                    textDocument: {
                        uri: B
                    },
                    position: G
                }
            };
        case "incomingCalls":
            return {
                method: "textDocument/prepareCallHierarchy", params: {
                    textDocument: {
                        uri: B
                    },
                    position: G
                }
            };
        case "outgoingCalls":
            return {
                method: "textDocument/prepareCallHierarchy", params: {
                    textDocument: {
                        uri: B
                    },
                    position: G
                }
            }
    }
}

