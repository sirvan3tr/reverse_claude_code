# API Call Handling Files

This document catalogs all files that handle API calls to the Anthropic API and related services.

## Core API Files

### 1. API Client Creation
**Location**: `modules/engine/005215_oC.js`
**Function**: `createApiClient` (`oC`)
**Purpose**: Creates the Anthropic API client with appropriate configuration
- Handles multiple cloud providers (Bedrock, Foundry, Vertex AI)
- Sets up authentication (API key, auth token, OAuth)
- Configures headers, timeouts, and retry policies
- Supports fetch override for testing/mocking

**Key Features:**
- Environment variable detection (`CLAUDE_CODE_USE_BEDROCK`, `CLAUDE_CODE_USE_FOUNDRY`, etc.)
- Remote session support (`x-claude-remote-session-id`)
- Container ID tracking (`x-claude-remote-container-id`)
- Additional protection headers
- Default timeout: 600000ms (10 minutes)

### 2. Core API Call Logic
**Location**: `modules/engine/011533_SW9.js`
**Function**: `coreApiCall` (`SW9`)
**Purpose**: Main API interaction logic, handles streaming, tool schemas, and retries
- Builds tool schemas from definitions
- Normalizes messages for API
- Constructs system prompts
- Handles streaming responses
- Manages prompt caching
- Tracks telemetry and performance

**Key Responsibilities:**
- Tool schema building with MCP tool support
- Message normalization (`GJ`)
- System prompt construction
- Streaming event processing
- Error detection and handling
- Model fallback coordination
- Query tracking integration

### 3. Streaming Wrapper
**Location**: `modules/engine/011531_zHA.js`
**Function**: `streamLLMResponse` (`zHA`)
**Purpose**: Async generator wrapper for streaming LLM responses
- Wraps `coreApiCall` with additional processing
- Handles streaming event transformation
- Manages response chunking

## Anthropic SDK (Bundled)

The following files are part of the bundled Anthropic TypeScript SDK:

### Base Client
**Location**: `modules/004040_lG.js`
**Class**: `Anthropic` (base client class)
**Purpose**: Core Anthropic SDK client implementation
- Base URL configuration
- Authentication (API key, auth token)
- Request/response handling
- Retry logic integration
- Browser environment detection

### Messages API
**Location**: `modules/004019_$a1.js` (likely)
**Purpose**: Messages API endpoint implementation
- `messages.stream()` - Streaming message API
- `messages.create()` - Non-streaming message API
- Tool use handling
- System prompt support

### Request Building
**Location**: `modules/004130_ao1.js`
**Class**: `BedrockClient` (extends base client)
**Purpose**: Request building and transformation
- AWS Bedrock-specific request building
- Path transformation (`/v1/messages` → `/model/{model}/invoke-with-response-stream`)
- Anthropic version injection
- Beta header handling

### Completions API
**Location**: `modules/004027_Na1.js`
**Purpose**: Legacy completions API support
- `/v1/complete` endpoint
- Beta header handling

## Error Handling & Retries

### Retry Strategy
**Location**: `modules/004394_VMA.js`
**Function**: `createRetryMiddleware` (`VMA`)
**Purpose**: Retry middleware for API requests
- Multiple retry strategies
- Exponential backoff
- Retry-after header support
- Redirect handling

### Exponential Backoff
**Location**: `modules/005044_sQA.js`
**Class**: `ExponentialRetryStrategy`
**Purpose**: Exponential backoff calculation
- MIN_EXPONENTIAL_BACKOFF_MS
- MAX_EXPONENTIAL_BACKOFF_MS
- EXPONENTIAL_DELTA_BACKOFF_MS
- HTTP 410 (Gone) special handling

### Retry Decision Logic
**Location**: `modules/007043_xX5.js`
**Function**: `shouldRetry` (`xX5`)
**Purpose**: Determines if an error should trigger a retry
- Checks error type (`overloaded_error`)
- HTTP status code analysis (408, 409, 429, 5xx)
- `x-should-retry` header support
- OAuth token refresh triggers

### Retry Config
**Location**: `modules/004172_PRB.js`
**Function**: `getRetryConfig` (`PV3`)
**Purpose**: Configures retry behavior
- Max retry attempts
- Status codes to retry
- Retry delay multiplier
- Total timeout limits

## Cloud Provider Integrations

### AWS Bedrock
**Location**: `modules/004130_ao1.js`
**Class**: `BedrockClient` (`k01`)
**Purpose**: AWS Bedrock integration
- AWS region configuration
- AWS credentials (access key, secret key, session token)
- AWS signature v4 authentication
- Bedrock-specific endpoint paths

**Related Files:**
- AWS credential resolution: `modules/002489_hlQ.js` (likely)
- AWS region detection: `modules/002488_flQ.js` (likely)

### Azure Foundry
**Location**: `modules/engine/005215_oC.js` (lines 54-68)
**Class**: `FoundryClient` (`g01`)
**Purpose**: Azure Foundry integration
- Azure AD token provider
- Cognitive Services authentication
- Foundry-specific configuration

### Google Vertex AI
**Location**: `modules/engine/005215_oC.js` (lines 70-91)
**Class**: `VertexClient` (`yQ1`)
**Purpose**: Google Vertex AI integration
- Google Cloud authentication
- Project ID detection
- Region mapping
- Google Auth scopes

## Request/Response Processing

### Message Normalization
**Location**: `modules/engine/010504_GJ.js`
**Function**: `messageNormalizer` (`GJ`)
**Purpose**: Normalizes and filters messages for API calls
- Removes invalid message types
- Validates message structure
- Handles attachments
- Filters system messages

### Attachment Normalization
**Location**: `modules/engine/010526_X97.js`
**Function**: `attachmentNormalizer` (`X97`)
**Purpose**: Normalizes attachments for the API
- Injects meta-instructions
- Handles file attachments
- Processes image attachments
- Manages attachment metadata

### System Prompt Building
**Location**: `modules/prompts/011511_zb.js`
**Function**: `systemPromptBuilder` (`zb`)
**Purpose**: Builds the base system prompt for CLI sessions
- Environment information injection
- Tool definitions
- Output style configuration
- Task management instructions

## Telemetry & Monitoring

### API Telemetry
**Location**: `modules/engine/011533_SW9.js` (scattered throughout)
**Purpose**: Tracks API call metrics
- Request timing
- Token usage
- Error rates
- Streaming performance
- Model fallback events

**Events Tracked:**
- `tengu_api_before_normalize`
- `tengu_api_after_normalize`
- `tengu_streaming_stall`
- `tengu_streaming_error`
- `tengu_model_fallback_triggered`

## Model Fallback

### Fallback Logic
**Location**: `modules/engine/008217_ew.js` (lines 137-149)
**Purpose**: Handles model fallback on errors
- Detects fallback-triggering errors
- Switches to fallback model (e.g., Sonnet → Haiku)
- Tombstones previous messages
- Retries with fallback model

**Related:**
- Error detection: `modules/007043_xX5.js`
- Fallback model selection: `modules/engine/011533_SW9.js`

## Streaming Event Processing

### Stream Event Handling
**Location**: `modules/engine/011533_SW9.js` (lines 139-350+)
**Purpose**: Processes streaming events from API
- Content block deltas
- Tool use blocks
- Citations
- Thinking tokens
- Server tool use
- Error events

**Key Event Types:**
- `content_block_start`
- `content_block_delta`
- `content_block_stop`
- `message_start`
- `message_delta`
- `message_stop`
- `error`

## Authentication

### OAuth Token Handling
**Location**: `modules/auth/002020_bO1.js`
**Function**: `oauthTokenHandler` (`bO1`)
**Purpose**: Handles OAuth token exchange and refresh
- Token refresh logic
- Token validation
- API key fallback

### API Key Management
**Location**: `modules/core/011733_b1.js` (likely)
**Function**: `getConfig` (`b1`)
**Purpose**: Reads API key from configuration
- Config file parsing
- Environment variable fallback
- OAuth token integration

## Testing & Mocking

### Fetch Override
**Location**: `modules/engine/005215_oC.js` (line 28-29)
**Purpose**: Allows fetch override for testing
- Mock API responses
- Test error scenarios
- Network simulation

## Summary

**Core Flow:**
1. `createApiClient` (`005215_oC.js`) - Creates configured client
2. `streamLLMResponse` (`011531_zHA.js`) - Wraps streaming logic
3. `coreApiCall` (`011533_SW9.js`) - Main API interaction
4. `Anthropic SDK` (`004040_lG.js` + related) - HTTP request/response
5. Retry middleware (`004394_VMA.js`) - Error handling & retries
6. Event processing (`011533_SW9.js`) - Stream event handling

**Key Files by Category:**
- **Client Creation**: `005215_oC.js`
- **API Logic**: `011533_SW9.js`, `011531_zHA.js`
- **SDK Core**: `004040_lG.js`, `004019_$a1.js`, `004130_ao1.js`
- **Error Handling**: `004394_VMA.js`, `005044_sQA.js`, `007043_xX5.js`
- **Cloud Providers**: `004130_ao1.js` (Bedrock), `005215_oC.js` (Foundry/Vertex)
- **Normalization**: `010504_GJ.js`, `010526_X97.js`
- **Authentication**: `002020_bO1.js`, `011733_b1.js`

