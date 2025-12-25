function WfA() {
    return pG("prompt_cache_1h_experiment", "use_1h_cache", !1) ? {
        type: "ephemeral",
        ttl: "1h"
    } : {
        type: "ephemeral"
    }
}

