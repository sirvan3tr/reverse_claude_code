var og = O(() => {
    hg();
    R0A();
    Ba1();
    xC();
    Rv();
    Ka1();
    $OA();
    q11();
    Na1();
    Pa1();
    qa1();
    Ta1();
    Ba1();
    nM();
    A11();
    R0A();
    xa1 = lG, v11 = new WeakMap, Sa1 = new WeakSet, rCB = function() {
        return this.baseURL !== "https://api.anthropic.com"
    };
    lG.Anthropic = xa1;
    lG.HUMAN_PROMPT = sCB;
    lG.AI_PROMPT = tCB;
    lG.DEFAULT_TIMEOUT = 600000;
    lG.AnthropicError = U2;
    lG.APIError = F9;
    lG.APIConnectionError = SC;
    lG.APIConnectionTimeoutError = Ov;
    lG.APIUserAbortError = LX;
    lG.NotFoundError = O0A;
    lG.ConflictError = hLA;
    lG.RateLimitError = uLA;
    lG.BadRequestError = bLA;
    lG.AuthenticationError = L0A;
    lG.InternalServerError = mLA;
    lG.PermissionDeniedError = fLA;
    lG.UnprocessableEntityError = gLA;
    lG.toFile = O11;
    OT = class OT extends lG {
        constructor() {
            super(...arguments);
            this.completions = new Xn(this), this.messages = new uN(this), this.models = new MJA(this), this.beta = new tE(this)
        }
    };
    OT.Completions = Xn;
    OT.Messages = uN;
    OT.Models = MJA;
    OT.Beta = tE
});
