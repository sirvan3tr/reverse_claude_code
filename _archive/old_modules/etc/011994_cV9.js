async function cV9(A, Q, B, G) {
    let Z = await XW7(),
        Y = G ? `

DOCUMENT-SPECIFIC UPDATE INSTRUCTIONS:
The document author has provided specific instructions for how this file should be updated. Pay extra attention to these instructions and follow them carefully:

"${G}"

These instructions take priority over the general rules below. Make sure your updates align with these specific guidelines.` : "";
    return IW7(Z, {
        docContents: A,
        docPath: Q,
        docTitle: B,
        customInstructions: Y
    })
}
