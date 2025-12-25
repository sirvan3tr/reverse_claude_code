var FOB, y01, EOB, co1 = (A) => new TextDecoder("utf-8").decode(A),
    DOB = (A) => new TextEncoder().encode(A),
    LX3 = () => {
        let A = new FOB.EventStreamMarshaller({
            utf8Encoder: co1,
            utf8Decoder: DOB
        });
        return {
            base64Decoder: y01.fromBase64,
            base64Encoder: y01.toBase64,
            utf8Decoder: DOB,
            utf8Encoder: co1,
            eventStreamMarshaller: A,
            streamCollector: EOB.streamCollector
        }
    },
    v01;
