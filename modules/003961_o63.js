function o63(A) {
    switch (A.output_type) {
        case "stream":
            return {
                output_type: A.output_type, text: Aa1(A.text)
            };
        case "execute_result":
        case "display_data":
            return {
                output_type: A.output_type, text: Aa1(A.data?.["text/plain"]), image: A.data && a63(A.data)
            };
        case "error":
            return {
                output_type: A.output_type, text: Aa1(`${A.ename}: ${A.evalue}
${A.traceback.join(`
`)}`)
            }
    }
}

