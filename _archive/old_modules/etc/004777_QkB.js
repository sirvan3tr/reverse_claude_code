var QkB = (A, Q, B, G, Z) => {
        return (...Y) => {
            B.trace(`Executing function ${Q}`);
            let J = G?.startMeasurement(Q, Z);
            if (Z) {
                let X = Q + "CallCount";
                G?.incrementFields({
                    [X]: 1
                }, Z)
            }
            try {
                let X = A(...Y);
                return J?.end({
                    success: !0
                }), B.trace(`Returning result from ${Q}`), X
            } catch (X) {
                B.trace(`Error occurred in ${Q}`);
                try {
                    B.trace(JSON.stringify(X))
                } catch (I) {
                    B.trace("Unable to print error message.")
                }
                throw J?.end({
                    success: !1
                }, X), X
            }
        }
    },
    D5 = (A, Q, B, G, Z) => {
        return (...Y) => {
            B.trace(`Executing function ${Q}`);
            let J = G?.startMeasurement(Q, Z);
            if (Z) {
                let X = Q + "CallCount";
                G?.incrementFields({
                    [X]: 1
                }, Z)
            }
            return G?.setPreQueueTime(Q, Z), A(...Y).then((X) => {
                return B.trace(`Returning result from ${Q}`), J?.end({
                    success: !0
                }), X
            }).catch((X) => {
                B.trace(`Error occurred in ${Q}`);
                try {
                    B.trace(JSON.stringify(X))
                } catch (I) {
                    B.trace("Unable to print error message.")
                }
                throw J?.end({
                    success: !1
                }, X), X
            })
        }
    };
