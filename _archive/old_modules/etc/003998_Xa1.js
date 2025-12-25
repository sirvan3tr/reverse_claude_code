var Xa1 = () => {
        if (typeof File > "u") {
            let {
                process: A
            } = globalThis, Q = typeof A?.versions?.node === "string" && parseInt(A.versions.node.split(".")) < 20;
            throw Error("`File` is not defined as a global, which is required for file uploads." + (Q ? " Update to Node 20 LTS or newer, or set `globalThis.File` to `import('node:buffer').File`." : ""))
        }
    },
    Ia1 = (A) => A != null && typeof A === "object" && typeof A[Symbol.asyncIterator] === "function",
    UJA = async (A, Q) => {
        return {
            ...A,
            body: await Y83(A.body, Q)
        }
    }, vCB, Y83 = async (A, Q) => {
        if (!await Z83(Q)) throw TypeError("The provided fetch function does not support file uploads with the current global FormData class.");
        let B = new FormData;
        return await Promise.all(Object.entries(A || {}).map(([G, Z]) => Ja1(B, G, Z))), B
    }, J83 = (A) => A instanceof Blob && ("name" in A), Ja1 = async (A, Q, B) => {
        if (B === void 0) return;
        if (B == null) throw TypeError(`Received null for "${Q}"; to pass null in FormData, you must use the string 'null'`);
        if (typeof B === "string" || typeof B === "number" || typeof B === "boolean") A.append(Q, String(B));
        else if (B instanceof Response) {
            let G = {},
                Z = B.headers.get("Content-Type");
            if (Z) G = {
                type: Z
            };
            A.append(Q, k0A([await B.blob()], GOA(B), G))
        } else if (Ia1(B)) A.append(Q, k0A([await new Response(oA1(B)).blob()], GOA(B)));
        else if (J83(B)) A.append(Q, k0A([B], GOA(B), {
            type: B.type
        }));
        else if (Array.isArray(B)) await Promise.all(B.map((G) => Ja1(A, Q + "[]", G)));
        else if (typeof B === "object") await Promise.all(Object.entries(B).map(([G, Z]) => Ja1(A, `${Q}[${G}]`, Z)));
        else throw TypeError(`Invalid value given to form, expected a string, number, boolean, object, Array, File or Blob but got ${B} instead`)
    };
