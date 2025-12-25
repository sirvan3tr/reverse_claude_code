var rfQ = U((mfQ) => {
    Object.defineProperty(mfQ, "__esModule", {
        value: !0
    });
    mfQ.SPECIAL_HEADERS = mfQ.HEADER_STATE = mfQ.MINOR = mfQ.MAJOR = mfQ.CONNECTION_TOKEN_CHARS = mfQ.HEADER_CHARS = mfQ.TOKEN = mfQ.STRICT_TOKEN = mfQ.HEX = mfQ.URL_CHAR = mfQ.STRICT_URL_CHAR = mfQ.USERINFO_CHARS = mfQ.MARK = mfQ.ALPHANUM = mfQ.NUM = mfQ.HEX_MAP = mfQ.NUM_MAP = mfQ.ALPHA = mfQ.FINISH = mfQ.H_METHOD_MAP = mfQ.METHOD_MAP = mfQ.METHODS_RTSP = mfQ.METHODS_ICE = mfQ.METHODS_HTTP = mfQ.METHODS = mfQ.LENIENT_FLAGS = mfQ.FLAGS = mfQ.TYPE = mfQ.ERROR = void 0;
    var W58 = yfQ(),
        K58;
    (function(A) {
        A[A.OK = 0] = "OK", A[A.INTERNAL = 1] = "INTERNAL", A[A.STRICT = 2] = "STRICT", A[A.LF_EXPECTED = 3] = "LF_EXPECTED", A[A.UNEXPECTED_CONTENT_LENGTH = 4] = "UNEXPECTED_CONTENT_LENGTH", A[A.CLOSED_CONNECTION = 5] = "CLOSED_CONNECTION", A[A.INVALID_METHOD = 6] = "INVALID_METHOD", A[A.INVALID_URL = 7] = "INVALID_URL", A[A.INVALID_CONSTANT = 8] = "INVALID_CONSTANT", A[A.INVALID_VERSION = 9] = "INVALID_VERSION", A[A.INVALID_HEADER_TOKEN = 10] = "INVALID_HEADER_TOKEN", A[A.INVALID_CONTENT_LENGTH = 11] = "INVALID_CONTENT_LENGTH", A[A.INVALID_CHUNK_SIZE = 12] = "INVALID_CHUNK_SIZE", A[A.INVALID_STATUS = 13] = "INVALID_STATUS", A[A.INVALID_EOF_STATE = 14] = "INVALID_EOF_STATE", A[A.INVALID_TRANSFER_ENCODING = 15] = "INVALID_TRANSFER_ENCODING", A[A.CB_MESSAGE_BEGIN = 16] = "CB_MESSAGE_BEGIN", A[A.CB_HEADERS_COMPLETE = 17] = "CB_HEADERS_COMPLETE", A[A.CB_MESSAGE_COMPLETE = 18] = "CB_MESSAGE_COMPLETE", A[A.CB_CHUNK_HEADER = 19] = "CB_CHUNK_HEADER", A[A.CB_CHUNK_COMPLETE = 20] = "CB_CHUNK_COMPLETE", A[A.PAUSED = 21] = "PAUSED", A[A.PAUSED_UPGRADE = 22] = "PAUSED_UPGRADE", A[A.PAUSED_H2_UPGRADE = 23] = "PAUSED_H2_UPGRADE", A[A.USER = 24] = "USER"
    })(K58 = mfQ.ERROR || (mfQ.ERROR = {}));
    var V58;
    (function(A) {
        A[A.BOTH = 0] = "BOTH", A[A.REQUEST = 1] = "REQUEST", A[A.RESPONSE = 2] = "RESPONSE"
    })(V58 = mfQ.TYPE || (mfQ.TYPE = {}));
    var H58;
    (function(A) {
        A[A.CONNECTION_KEEP_ALIVE = 1] = "CONNECTION_KEEP_ALIVE", A[A.CONNECTION_CLOSE = 2] = "CONNECTION_CLOSE", A[A.CONNECTION_UPGRADE = 4] = "CONNECTION_UPGRADE", A[A.CHUNKED = 8] = "CHUNKED", A[A.UPGRADE = 16] = "UPGRADE", A[A.CONTENT_LENGTH = 32] = "CONTENT_LENGTH", A[A.SKIPBODY = 64] = "SKIPBODY", A[A.TRAILING = 128] = "TRAILING", A[A.TRANSFER_ENCODING = 512] = "TRANSFER_ENCODING"
    })(H58 = mfQ.FLAGS || (mfQ.FLAGS = {}));
    var D58;
    (function(A) {
        A[A.HEADERS = 1] = "HEADERS", A[A.CHUNKED_LENGTH = 2] = "CHUNKED_LENGTH", A[A.KEEP_ALIVE = 4] = "KEEP_ALIVE"
    })(D58 = mfQ.LENIENT_FLAGS || (mfQ.LENIENT_FLAGS = {}));
    var D4;
    (function(A) {
        A[A.DELETE = 0] = "DELETE", A[A.GET = 1] = "GET", A[A.HEAD = 2] = "HEAD", A[A.POST = 3] = "POST", A[A.PUT = 4] = "PUT", A[A.CONNECT = 5] = "CONNECT", A[A.OPTIONS = 6] = "OPTIONS", A[A.TRACE = 7] = "TRACE", A[A.COPY = 8] = "COPY", A[A.LOCK = 9] = "LOCK", A[A.MKCOL = 10] = "MKCOL", A[A.MOVE = 11] = "MOVE", A[A.PROPFIND = 12] = "PROPFIND", A[A.PROPPATCH = 13] = "PROPPATCH", A[A.SEARCH = 14] = "SEARCH", A[A.UNLOCK = 15] = "UNLOCK", A[A.BIND = 16] = "BIND", A[A.REBIND = 17] = "REBIND", A[A.UNBIND = 18] = "UNBIND", A[A.ACL = 19] = "ACL", A[A.REPORT = 20] = "REPORT", A[A.MKACTIVITY = 21] = "MKACTIVITY", A[A.CHECKOUT = 22] = "CHECKOUT", A[A.MERGE = 23] = "MERGE", A[A["M-SEARCH"] = 24] = "M-SEARCH", A[A.NOTIFY = 25] = "NOTIFY", A[A.SUBSCRIBE = 26] = "SUBSCRIBE", A[A.UNSUBSCRIBE = 27] = "UNSUBSCRIBE", A[A.PATCH = 28] = "PATCH", A[A.PURGE = 29] = "PURGE", A[A.MKCALENDAR = 30] = "MKCALENDAR", A[A.LINK = 31] = "LINK", A[A.UNLINK = 32] = "UNLINK", A[A.SOURCE = 33] = "SOURCE", A[A.PRI = 34] = "PRI", A[A.DESCRIBE = 35] = "DESCRIBE", A[A.ANNOUNCE = 36] = "ANNOUNCE", A[A.SETUP = 37] = "SETUP", A[A.PLAY = 38] = "PLAY", A[A.PAUSE = 39] = "PAUSE", A[A.TEARDOWN = 40] = "TEARDOWN", A[A.GET_PARAMETER = 41] = "GET_PARAMETER", A[A.SET_PARAMETER = 42] = "SET_PARAMETER", A[A.REDIRECT = 43] = "REDIRECT", A[A.RECORD = 44] = "RECORD", A[A.FLUSH = 45] = "FLUSH"
    })(D4 = mfQ.METHODS || (mfQ.METHODS = {}));
    mfQ.METHODS_HTTP = [D4.DELETE, D4.GET, D4.HEAD, D4.POST, D4.PUT, D4.CONNECT, D4.OPTIONS, D4.TRACE, D4.COPY, D4.LOCK, D4.MKCOL, D4.MOVE, D4.PROPFIND, D4.PROPPATCH, D4.SEARCH, D4.UNLOCK, D4.BIND, D4.REBIND, D4.UNBIND, D4.ACL, D4.REPORT, D4.MKACTIVITY, D4.CHECKOUT, D4.MERGE, D4["M-SEARCH"], D4.NOTIFY, D4.SUBSCRIBE, D4.UNSUBSCRIBE, D4.PATCH, D4.PURGE, D4.MKCALENDAR, D4.LINK, D4.UNLINK, D4.PRI, D4.SOURCE];
    mfQ.METHODS_ICE = [D4.SOURCE];
    mfQ.METHODS_RTSP = [D4.OPTIONS, D4.DESCRIBE, D4.ANNOUNCE, D4.SETUP, D4.PLAY, D4.PAUSE, D4.TEARDOWN, D4.GET_PARAMETER, D4.SET_PARAMETER, D4.REDIRECT, D4.RECORD, D4.FLUSH, D4.GET, D4.POST];
    mfQ.METHOD_MAP = W58.enumToMap(D4);
    mfQ.H_METHOD_MAP = {};
    Object.keys(mfQ.METHOD_MAP).forEach((A) => {
        if (/^H/.test(A)) mfQ.H_METHOD_MAP[A] = mfQ.METHOD_MAP[A]
    });
    var F58;
    (function(A) {
        A[A.SAFE = 0] = "SAFE", A[A.SAFE_WITH_CB = 1] = "SAFE_WITH_CB", A[A.UNSAFE = 2] = "UNSAFE"
    })(F58 = mfQ.FINISH || (mfQ.FINISH = {}));
    mfQ.ALPHA = [];
    for (let A = 65; A <= 90; A++) mfQ.ALPHA.push(String.fromCharCode(A)), mfQ.ALPHA.push(String.fromCharCode(A + 32));
    mfQ.NUM_MAP = {
        0: 0,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6,
        7: 7,
        8: 8,
        9: 9
    };
    mfQ.HEX_MAP = {
        0: 0,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6,
        7: 7,
        8: 8,
        9: 9,
        A: 10,
        B: 11,
        C: 12,
        D: 13,
        E: 14,
        F: 15,
        a: 10,
        b: 11,
        c: 12,
        d: 13,
        e: 14,
        f: 15
    };
    mfQ.NUM = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    mfQ.ALPHANUM = mfQ.ALPHA.concat(mfQ.NUM);
    mfQ.MARK = ["-", "_", ".", "!", "~", "*", "'", "(", ")"];
    mfQ.USERINFO_CHARS = mfQ.ALPHANUM.concat(mfQ.MARK).concat(["%", ";", ":", "&", "=", "+", "$", ","]);
    mfQ.STRICT_URL_CHAR = ["!", '"', "$", "%", "&", "'", "(", ")", "*", "+", ",", "-", ".", "/", ":", ";", "<", "=", ">", "@", "[", "\\", "]", "^", "_", "`", "{", "|", "}", "~"].concat(mfQ.ALPHANUM);
    mfQ.URL_CHAR = mfQ.STRICT_URL_CHAR.concat(["\t", "\f"]);
    for (let A = 128; A <= 255; A++) mfQ.URL_CHAR.push(A);
    mfQ.HEX = mfQ.NUM.concat(["a", "b", "c", "d", "e", "f", "A", "B", "C", "D", "E", "F"]);
    mfQ.STRICT_TOKEN = ["!", "#", "$", "%", "&", "'", "*", "+", "-", ".", "^", "_", "`", "|", "~"].concat(mfQ.ALPHANUM);
    mfQ.TOKEN = mfQ.STRICT_TOKEN.concat([" "]);
    mfQ.HEADER_CHARS = ["\t"];
    for (let A = 32; A <= 255; A++)
        if (A !== 127) mfQ.HEADER_CHARS.push(A);
    mfQ.CONNECTION_TOKEN_CHARS = mfQ.HEADER_CHARS.filter((A) => A !== 44);
    mfQ.MAJOR = mfQ.NUM_MAP;
    mfQ.MINOR = mfQ.MAJOR;
    var jGA;
    (function(A) {
        A[A.GENERAL = 0] = "GENERAL", A[A.CONNECTION = 1] = "CONNECTION", A[A.CONTENT_LENGTH = 2] = "CONTENT_LENGTH", A[A.TRANSFER_ENCODING = 3] = "TRANSFER_ENCODING", A[A.UPGRADE = 4] = "UPGRADE", A[A.CONNECTION_KEEP_ALIVE = 5] = "CONNECTION_KEEP_ALIVE", A[A.CONNECTION_CLOSE = 6] = "CONNECTION_CLOSE", A[A.CONNECTION_UPGRADE = 7] = "CONNECTION_UPGRADE", A[A.TRANSFER_ENCODING_CHUNKED = 8] = "TRANSFER_ENCODING_CHUNKED"
    })(jGA = mfQ.HEADER_STATE || (mfQ.HEADER_STATE = {}));
    mfQ.SPECIAL_HEADERS = {
        connection: jGA.CONNECTION,
        "content-length": jGA.CONTENT_LENGTH,
        "proxy-connection": jGA.CONNECTION,
        "transfer-encoding": jGA.TRANSFER_ENCODING,
        upgrade: jGA.UPGRADE
    }
});
