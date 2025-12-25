function On1(...A) {
    let Q = globalThis.ReadableStream;
    if (typeof Q > "u") throw Error("`ReadableStream` is not defined as a global; You will need to polyfill it, `globalThis.ReadableStream = ReadableStream`");
    return new Q(...A)
}

