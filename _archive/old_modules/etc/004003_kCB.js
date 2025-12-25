var kCB = (A) => A != null && typeof A === "object" && typeof A.size === "number" && typeof A.type === "string" && typeof A.text === "function" && typeof A.slice === "function" && typeof A.arrayBuffer === "function",
    X83 = (A) => A != null && typeof A === "object" && typeof A.name === "string" && typeof A.lastModified === "number" && kCB(A),
    I83 = (A) => A != null && typeof A === "object" && typeof A.url === "string" && typeof A.blob === "function";
