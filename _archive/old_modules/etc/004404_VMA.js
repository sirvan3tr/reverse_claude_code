function VMA(A, Q = {
    maxRetries: WMA
}) {
    let B = Q.logger || C$3;
    return {
        name: $$3,
        async sendRequest(G, Z) {
            var Y, J;
            let X, I, W = -1;
            A: while (!0) {
                W += 1, X = void 0, I = void 0;
                try {
                    B.info(`Retry ${W}: Attempting to send request`, G.requestId), X = await Z(G), B.info(`Retry ${W}: Received a response from request`, G.requestId)
                } catch (K) {
                    if (B.error(`Retry ${W}: Received an error from request`, G.requestId), I = K, !K || I.name !== "RestError") throw K;
                    X = I.response
                }
                if ((Y = G.abortSignal) === null || Y === void 0 ? void 0 : Y.aborted) throw B.error(`Retry ${W}: Request aborted.`), new Tn;
                if (W >= ((J = Q.maxRetries) !== null && J !== void 0 ? J : WMA))
                    if (B.info(`Retry ${W}: Maximum retries reached. Returning the last received response, or throwing the last received error.`), I) throw I;
                    else if (X) return X;
                else throw Error("Maximum retries reached with no response or error to throw");
                B.info(`Retry ${W}: Processing ${A.length} retry strategies.`);
                Q: for (let K of A) {
                    let V = K.logger || B;
                    V.info(`Retry ${W}: Processing retry strategy ${K.name}.`);
                    let H = K.retry({
                        retryCount: W,
                        response: X,
                        responseError: I
                    });
                    if (H.skipStrategy) {
                        V.info(`Retry ${W}: Skipped.`);
                        continue Q
                    }
                    let {
                        errorToThrow: D,
                        retryAfterInMs: F,
                        redirectTo: E
                    } = H;
                    if (D) throw V.error(`Retry ${W}: Retry strategy ${K.name} throws error:`, D), D;
                    if (F || F === 0) {
                        V.info(`Retry ${W}: Retry strategy ${K.name} retries after ${F}`), await NxB(F, void 0, {
                            abortSignal: G.abortSignal
                        });
                        continue A
                    }
                    if (E) {
                        V.info(`Retry ${W}: Retry strategy ${K.name} redirects to ${E}`), G.url = E;
                        continue A
                    }
                }
                if (I) throw B.info("None of the retry strategies could work with the received error. Throwing it."), I;
                if (X) return B.info("None of the retry strategies could work with the received response. Returning it."), X
            }
        }
    }
}
