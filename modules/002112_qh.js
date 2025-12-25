var qh = U((hb4) => {
    var qVQ = () => (A, Q) => async (B) => {
        try {
            let G = await A(B),
                {
                    clientName: Z,
                    commandName: Y,
                    logger: J,
                    dynamoDbDocumentClientOptions: X = {}
                } = Q,
                {
                    overrideInputFilterSensitiveLog: I,
                    overrideOutputFilterSensitiveLog: W
                } = X,
                K = I ?? Q.inputFilterSensitiveLog,
                V = W ?? Q.outputFilterSensitiveLog,
                {
                    $metadata: H,
                    ...D
                } = G.output;
            return J?.info?.({
                clientName: Z,
                commandName: Y,
                input: K(B.input),
                output: V(D),
                metadata: H
            }), G
        } catch (G) {
            let {
                clientName: Z,
                commandName: Y,
                logger: J,
                dynamoDbDocumentClientOptions: X = {}
            } = Q, {
                overrideInputFilterSensitiveLog: I
            } = X, W = I ?? Q.inputFilterSensitiveLog;
            throw J?.error?.({
                clientName: Z,
                commandName: Y,
                input: W(B.input),
                error: G,
                metadata: G.$metadata
            }), G
        }
    }, NVQ = {
        name: "loggerMiddleware",
        tags: ["LOGGER"],
        step: "initialize",
        override: !0
    }, fb4 = (A) => ({
        applyToStack: (Q) => {
            Q.add(qVQ(), NVQ)
        }
    });
    hb4.getLoggerPlugin = fb4;
    hb4.loggerMiddleware = qVQ;
    hb4.loggerMiddlewareOptions = NVQ
});
