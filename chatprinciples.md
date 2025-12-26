# Conversational Agent Architecture Patterns

**Document Purpose**: Catalog proven architectural patterns for building conversational agents, with analysis of trade-offs and use cases.

**Last Updated**: October 2, 2025

---

## Table of Contents

1. [State Machine Architecture](#1-state-machine-architecture) ⭐ **Used in VibeSDK**
2. [Intent-Router Architecture](#2-intent-router-architecture)
3. [Task Stack Architecture](#3-task-stack-architecture)
4. [Conversation Graph Architecture](#4-conversation-graph-architecture)
5. [Ambient Context Architecture](#5-ambient-context-architecture)
6. [Multi-Agent Swarm Architecture](#6-multi-agent-swarm-architecture)
7. [Hybrid Intent-Router + Ambient Context](#7-hybrid-intent-router--ambient-context)
8. [Generalized Multi-Agent Framework](#8-generalized-multi-agent-framework) ⭐ **Recommended for WhatsApp**
9. [Comparative Analysis](#comparative-analysis)
10. [Decision Framework](#decision-framework)

---

## 1. State Machine Architecture

⭐ **Currently Used in VibeSDK**

### Overview

A rigid, predictable state machine where the agent transitions through well-defined states. Each state has specific entry/exit conditions and allowed transitions.

### Architecture

```typescript
enum AgentState {
  IDLE,
  PHASE_GENERATING,
  PHASE_IMPLEMENTING,
  REVIEWING,
  FINALIZING,
}

interface StateTransition {
  from: AgentState;
  to: AgentState;
  condition: (context: Context) => boolean;
  action?: (context: Context) => Promise<void>;
}

class StateMachineAgent {
  state: AgentState = AgentState.IDLE;
  transitions: StateTransition[];
  
  async handleMessage(message: string) {
    // Check if message triggers state transition
    const transition = this.findValidTransition(message);
    
    if (transition) {
      await this.executeTransition(transition);
    } else {
      await this.handleInState(message);
    }
  }
  
  findValidTransition(message: string): StateTransition | null {
    return this.transitions.find(t => 
      t.from === this.state && t.condition({ message })
    );
  }
}
```

### State Flow Example

```
IDLE (waiting for user input)
  ↓ (user requests new app)
PHASE_GENERATING (AI planning next phase)
  ↓ (phase spec complete)
PHASE_IMPLEMENTING (AI generating code)
  ↓ (all files generated)
REVIEWING (quality checks)
  ↓ (issues found → regenerate files)
  ↓ (no issues)
FINALIZING (final polish)
  ↓ (complete)
IDLE (ready for next request)
```

### VibeSDK Implementation

```typescript
// From simpleGeneratorAgent.ts
interface CodeGenState {
  state: 'IDLE' | 'PHASE_GENERATING' | 'PHASE_IMPLEMENTING' | 'REVIEWING' | 'FINALIZING';
  currentPhase: PhaseGenerationResult | null;
  generatedFilesMap: Record<string, FileState>;
  pendingUserInputs: string[];
  reviewCycleCount: number;
  // ... 20+ other fields
}

async processStateMachine() {
  while (true) {
    switch (this.state.state) {
      case 'IDLE':
        if (this.state.pendingUserInputs.length > 0) {
          await this.transitionTo('PHASE_GENERATING');
        } else {
          break; // Wait for input
        }
        break;
      
      case 'PHASE_GENERATING':
        await this.generatePhase();
        await this.transitionTo('PHASE_IMPLEMENTING');
        break;
      
      case 'PHASE_IMPLEMENTING':
        await this.implementPhase();
        await this.transitionTo('REVIEWING');
        break;
      
      case 'REVIEWING':
        const hasIssues = await this.reviewCode();
        if (hasIssues && this.state.reviewCycleCount < 2) {
          await this.transitionTo('PHASE_IMPLEMENTING');
        } else {
          await this.transitionTo('FINALIZING');
        }
        break;
      
      case 'FINALIZING':
        await this.finalizeApp();
        await this.transitionTo('IDLE');
        break;
    }
  }
}
```

### Advantages

✅ **Predictable**: Clear flow, easy to reason about
✅ **Debuggable**: Can visualize current state at any time
✅ **Testable**: Each state transition can be unit tested
✅ **Progress Tracking**: Users see clear progression
✅ **Error Recovery**: Can reset to known good states

### Disadvantages

❌ **Rigid**: Hard to handle non-linear conversations
❌ **Context Switching**: User can't easily switch topics mid-flow
❌ **Complexity**: Many states = complex transition logic
❌ **User Frustration**: Can feel "stuck" in a state

### Best For

- Linear, multi-step workflows (code generation, form filling)
- Processes with clear stages (onboarding, checkout)
- When progress visualization is important
- Long-running tasks that need checkpoint/resume

### Not Ideal For

- Free-form conversations
- Quick back-and-forth queries
- Multi-topic discussions
- Interrupt-driven interactions

---

## 2. Intent-Router Architecture

### Overview

Every message is analyzed for intent, and the agent routes to the appropriate handler dynamically. No rigid states—fully fluid conversations.

### Architecture

```typescript
interface Intent {
  type: string;
  entities: Record<string, any>;
  confidence: number;
}

class IntentRouterAgent {
  handlers: Map<string, IntentHandler>;
  
  async handleMessage(message: string, context: Context) {
    // Classify intent
    const intent = await this.classifyIntent(message, context);
    
    // Route to handler
    const handler = this.handlers.get(intent.type);
    if (!handler) {
      return this.handleUnknownIntent(intent);
    }
    
    // Execute handler
    return await handler.execute(message, intent, context);
  }
  
  async classifyIntent(message: string, context: Context): Promise<Intent> {
    const prompt = `
      User message: "${message}"
      Recent context: ${context.recentMessages.slice(-5)}
      
      Classify intent and extract entities:
      - CREATE_INVOICE
      - EDIT_INVOICE
      - ADD_CLIENT
      - QUERY_HISTORY
      - GENERAL_QUESTION
      
      Return: { "type": "...", "entities": {...}, "confidence": 0.95 }
    `;
    
    return await executeInference(prompt);
  }
}
```

### Example Flow

```
User: "Create invoice for TechCorp, $500"
  → Intent: CREATE_INVOICE
  → Handler: InvoiceCreationHandler
  → Response: "✅ Invoice created"

User: "What's their email?"
  → Intent: QUERY_CLIENT
  → Handler: ClientQueryHandler
  → Response: "hello@techcorp.com"

User: "Change invoice to $600"
  → Intent: EDIT_INVOICE
  → Handler: InvoiceEditHandler
  → Response: "✅ Updated to $600"
```

### Advantages

✅ **Flexible**: Handles topic switching naturally
✅ **No State Management**: Each message is independent
✅ **Easy to Extend**: Add new intents = add new handlers
✅ **Natural Conversations**: Mimics human dialogue

### Disadvantages

❌ **Intent Classification Overhead**: Every message needs classification
❌ **Context Management**: Hard to maintain long-term context
❌ **Ambiguity**: Hard to resolve "it" or "that" references
❌ **No Progress Tracking**: User doesn't see workflow progress

### Best For

- Free-form conversations
- Quick queries and commands
- Multi-topic discussions
- Customer service chatbots

### Not Ideal For

- Complex multi-step workflows
- Processes requiring strict ordering
- When progress visualization matters

---

## 3. Task Stack Architecture

### Overview

Treat each task as a "process" (like OS process scheduling). User can suspend tasks and resume later. Tasks are pushed/popped from a stack.

### Architecture

```typescript
interface Task {
  id: string;
  type: string;
  status: 'active' | 'suspended' | 'completed';
  data: any;
  createdAt: number;
  lastActiveAt: number;
}

class TaskStackAgent {
  taskStack: {
    current: Task | null;
    suspended: Task[];
    completed: Task[];
  };
  
  async handleMessage(message: string) {
    const intent = await this.analyzeIntent(message);
    
    // Is user starting new task while another is active?
    if (intent.isNewTask && this.taskStack.current) {
      // Suspend current task
      this.taskStack.suspended.push({
        ...this.taskStack.current,
        status: 'suspended',
        lastActiveAt: Date.now()
      });
      
      await this.sendMessage(
        `📌 Paused your ${this.taskStack.current.type}. ` +
        `Let's handle this first!`
      );
    }
    
    // Is user resuming suspended task?
    if (intent.type === 'RESUME_TASK') {
      const task = this.taskStack.suspended.find(t => 
        t.id === intent.taskId
      );
      this.taskStack.current = task;
      this.taskStack.suspended = this.taskStack.suspended.filter(
        t => t.id !== intent.taskId
      );
      
      return await this.resumeTask(task);
    }
    
    // Continue with current or new task
    return await this.processTask(intent, this.taskStack.current);
  }
}
```

### Example Flow

```
User: "Create invoice for $500 to TechCorp"
Agent: "📄 Starting invoice... What's the description?"

User: "Wait, what's TechCorp's email?"
Agent: "📌 Paused the invoice. Let me check...
       TechCorp: hello@techcorp.com
       
       Want to continue the invoice?"

User: "Yes"
Agent: "✅ Resuming invoice for TechCorp ($500)
       What's the description?"

User: "Consulting work"
Agent: "✅ Invoice created!"

User: "Show my paused tasks"
Agent: "You have 1 paused task:
       1. 📄 Invoice for StartupXYZ ($1000)
       
       Reply with number to resume!"
```

### Advantages

✅ **Explicit Context Switching**: User knows what's paused
✅ **Multi-Tasking**: Multiple tasks can exist simultaneously
✅ **Resume Capability**: Easy to return to previous work
✅ **Clear Undo Path**: Can abandon tasks explicitly

### Disadvantages

❌ **User Cognitive Load**: Need to remember what's suspended
❌ **Complexity**: Managing stack state is tricky
❌ **Clutter**: Too many suspended tasks can be overwhelming
❌ **Explicit Resume**: User must explicitly resume (not automatic)

### Best For

- Long-running tasks that may be interrupted
- Users who multitask frequently
- When task persistence is important
- Professional tools (IDE-like experience)

### Not Ideal For

- Simple, quick interactions
- Users who want "automatic" behavior
- High-volume conversations

---

## 4. Conversation Graph Architecture

### Overview

Model conversation as a directed graph where each node is a "topic" and edges are transitions. Allows non-linear navigation through conversation space.

### Architecture

```typescript
interface ConversationNode {
  id: string;
  topic: string;
  context: Record<string, any>;
  entryTime: number;
  messages: Message[];
}

interface ConversationGraph {
  nodes: Map<string, ConversationNode>;
  currentNode: string;
  edges: Array<{
    from: string;
    to: string;
    reason: string;
    timestamp: number;
  }>;
}

class GraphBasedAgent {
  graph: ConversationGraph;
  
  async handleMessage(message: string) {
    const currentNode = this.graph.nodes.get(this.graph.currentNode);
    
    // Analyze if user is:
    // 1. Continuing current topic
    // 2. Branching to new topic
    // 3. Returning to previous topic
    const analysis = await this.analyzeTopicShift(
      message, 
      currentNode, 
      this.graph
    );
    
    if (analysis.isNewTopic) {
      // Create new node
      const newNode = this.createNode(analysis.newTopic);
      this.graph.nodes.set(newNode.id, newNode);
      this.graph.edges.push({
        from: this.graph.currentNode,
        to: newNode.id,
        reason: analysis.reason,
        timestamp: Date.now()
      });
      this.graph.currentNode = newNode.id;
      
      return await this.handleTopic(newNode, message);
    }
    
    if (analysis.isReturningTo) {
      // Jump back to previous node
      this.graph.currentNode = analysis.targetNodeId;
      const node = this.graph.nodes.get(analysis.targetNodeId);
      
      return await this.resumeTopic(node, message);
    }
    
    // Continue current topic
    return await this.handleTopic(currentNode, message);
  }
}
```

### Graph Visualization

```
[Invoice #1] ──→ [Add TechCorp Client] ──→ [Resume Invoice #1]
     ↓
[Tax Question] ──→ [Back to Invoice #1]
     ↓
[Check History] ──→ [Invoice #2 Start]
     ↓
[Revenue Report]
```

### Advantages

✅ **Natural Branching**: Mimics human thought patterns
✅ **Return to Any Topic**: Can jump to any previous node
✅ **Analytics**: Visualize conversation patterns
✅ **Context Preservation**: Each node retains full context

### Disadvantages

❌ **Complex Implementation**: Graph traversal logic is hard
❌ **Node Explosion**: Too many nodes = confusion
❌ **Hard to Visualize**: Users can't see the graph
❌ **Memory Overhead**: Storing full graph is expensive

### Best For

- Research/exploratory conversations
- Complex problem-solving
- Analytics and conversation mining
- Academic/experimental systems

### Not Ideal For

- Production chatbots (too complex)
- Simple transactional interactions
- High-volume conversations

---

## 5. Ambient Context Architecture

### Overview

No explicit states or tasks. Agent maintains full context and figures out what user wants on every message. Pure AI-driven.

### Architecture

```typescript
interface AmbientContext {
  // Everything the agent knows
  entities: {
    invoices: Invoice[];
    clients: Client[];
    expenses: Expense[];
    conversations: Message[];  // Full history
  };
  
  // What was recently mentioned
  recentFocus: {
    mentionedInvoice?: string;
    mentionedClient?: string;
    lastAction?: string;
  };
  
  // Learned patterns
  userPreferences: {
    defaultTaxRate: number;
    usualClients: string[];
  };
}

class AmbientAgent {
  async handleMessage(message: string, context: AmbientContext) {
    // Build MASSIVE prompt with all context
    const prompt = `
      You are an invoice assistant with full memory.
      
      Known Clients:
      ${context.entities.clients.map(c => `- ${c.name}`).join('\n')}
      
      Recent Invoices:
      ${context.entities.invoices.slice(-5).map(i => 
        `- ${i.id}: ${i.clientName} $${i.total} (${i.status})`
      ).join('\n')}
      
      Full Conversation History:
      ${context.entities.conversations.map(m => 
        `${m.role}: ${m.content}`
      ).join('\n')}
      
      Recent Focus:
      ${context.recentFocus.mentionedInvoice 
        ? `Working on invoice ${context.recentFocus.mentionedInvoice}`
        : 'No active task'}
      
      User just said: "${message}"
      
      What should you do? Respond naturally and take action.
    `;
    
    const response = await executeInference(prompt, {
      tools: ['create_invoice', 'update_invoice', 'query_data']
    });
    
    return response;
  }
}
```

### Example Flow

```
User: "Create invoice for TechCorp, 5 hours"
Agent: [Sees TechCorp in clients, knows usual rate]
       "📄 Invoice for TechCorp
       5 hours @ $100/hr = $500
       Send to hello@techcorp.com?"

User: "What's my October revenue?"
Agent: [Remembers invoice, saves as draft]
       "📊 October: $12,450
       
       Back to that TechCorp invoice - send it?"

User: "Yeah but 6 hours"
Agent: [Knows which invoice without asking]
       "✅ Updated to 6 hours ($660)
       📧 Sent!"
```

### Advantages

✅ **Most Natural**: Truly conversational
✅ **Full Memory**: Agent "remembers everything"
✅ **No State Management**: Pure AI decision-making
✅ **Seamless Interruptions**: Handles topic changes fluidly

### Disadvantages

❌ **Expensive**: Large prompts on every message
❌ **Latency**: Processing full context is slow
❌ **Unpredictable**: AI might make wrong assumptions
❌ **Hard to Debug**: Black box decision-making
❌ **Token Limits**: Context can exceed model limits

### Best For

- Premium conversational experiences
- Low-volume, high-value interactions
- When budget allows expensive AI calls
- Experimental/demo systems

### Not Ideal For

- High-volume chatbots
- Cost-sensitive applications
- Latency-critical systems
- Production systems requiring reliability

---

## 6. Multi-Agent Swarm Architecture

### Overview

Multiple specialized agents handle different domains. A "router agent" delegates to specialists. Agents can collaborate.

### Architecture

```typescript
interface AgentSwarm {
  router: RouterAgent;
  specialists: {
    invoiceAgent: InvoiceAgent;
    clientAgent: ClientAgent;
    reportingAgent: ReportingAgent;
    conversationalAgent: ChitChatAgent;
  };
}

class RouterAgent {
  async handleMessage(message: string) {
    // Classify which specialist to use
    const routing = await this.classify(message);
    
    if (routing.target === 'invoice') {
      return await this.swarm.specialists.invoiceAgent.handle(
        message, 
        routing.context
      );
    }
    
    if (routing.target === 'reporting') {
      return await this.swarm.specialists.reportingAgent.handle(
        message,
        routing.context
      );
    }
    
    // Specialists can collaborate
    if (routing.needsMultipleAgents) {
      const invoiceResult = await this.swarm.specialists.invoiceAgent
        .createDraft(routing.invoiceData);
      
      const clientResult = await this.swarm.specialists.clientAgent
        .fetchClient(routing.clientName);
      
      return this.combineResults(invoiceResult, clientResult);
    }
  }
}

class InvoiceAgent {
  async handle(message: string, context: any) {
    // Specialized in invoices only
    // Deep domain knowledge
    // Optimized prompts and workflows
  }
}
```

### Example Flow

```
User: "Create invoice for TechCorp, $500"
  → Router: Sends to InvoiceAgent
  → InvoiceAgent: Creates invoice
  → Response: "✅ Invoice created"

User: "What's TechCorp's phone number?"
  → Router: Sends to ClientAgent
  → ClientAgent: Queries client data
  → Response: "+1-555-1234"

User: "Show me October revenue"
  → Router: Sends to ReportingAgent
  → ReportingAgent: Aggregates data
  → Response: "📊 $12,450"
```

### Advantages

✅ **Separation of Concerns**: Each agent is focused
✅ **Easy to Optimize**: Tune each specialist independently
✅ **Easy to Extend**: Add new specialists without touching others
✅ **Collaboration**: Agents can work together

### Disadvantages

❌ **Routing Overhead**: Classification on every message
❌ **Coordination Complexity**: Managing multiple agents is hard
❌ **Shared State**: Need central state management
❌ **Debugging**: Harder to trace execution flow

### Best For

- Large platforms with many features
- When different domains need different optimizations
- Team development (different agents by different devs)
- Microservices architecture

### Not Ideal For

- Simple applications
- Single-domain problems
- When latency is critical

---

## 7. Hybrid Intent-Router + Ambient Context

### Overview

Combine intent routing (for structure) with ambient context (for natural conversation). Best of both worlds.

### Architecture

```typescript
class HybridAgent {
  // Full memory (ambient context)
  context: {
    entities: AllEntities;
    conversations: Message[];
    activeWork: Map<string, WorkItem>;  // Multiple drafts allowed
  };
  
  async handleMessage(message: string) {
    // Step 1: Build rich context
    const contextPrompt = this.buildAmbientContext();
    
    // Step 2: Classify intent (with context)
    const intent = await this.classifyIntent(message, contextPrompt);
    
    // Step 3: Route to handler (structured)
    const handler = this.selectHandler(intent);
    
    // Step 4: Handler executes with full context (natural)
    const result = await handler(message, this.context);
    
    // Step 5: Update context
    this.updateContext(result);
    
    return result;
  }
  
  buildAmbientContext(): string {
    return `
      Recent Clients: ${this.context.entities.clients.slice(-5)}
      Recent Invoices: ${this.context.entities.invoices.slice(-5)}
      Active Work: ${this.context.activeWork.size} drafts
      Last 10 messages: ${this.context.conversations.slice(-10)}
    `;
  }
}
```

### Example Flow

```
User: "Create invoice for TechCorp, 5 hours"
  → Intent: CREATE_INVOICE (routing)
  → Context: TechCorp exists, rate $100/hr (ambient)
  → Handler: InvoiceCreation with full context
  → Response: "Invoice draft #1 created"

User: "What's Jane's email?"
  → Intent: QUERY_CLIENT (routing)
  → Context: Invoice #1 still active (ambient)
  → Handler: ClientQuery
  → Response: "jane@example.com. Back to invoice #1?"

User: "No, create another for StartupXYZ $1000"
  → Intent: CREATE_INVOICE (routing)
  → Context: Keep draft #1, create #2 (ambient)
  → Handler: InvoiceCreation
  → Response: "Draft #2 created. You have 2 drafts."
```

### Advantages

✅ **Structured + Natural**: Benefits of both approaches
✅ **Fast Intent Classification**: With rich context
✅ **Full Memory**: Agent knows everything
✅ **Handles Interruptions**: Multiple active items

### Disadvantages

❌ **Still Expensive**: Large context on each message
❌ **Complex**: Two systems to maintain
❌ **Latency**: Context + classification overhead

### Best For

- Premium conversational experiences
- Complex multi-topic discussions
- When natural UX is critical
- Medium-volume applications

### Not Ideal For

- High-volume chatbots (cost)
- Latency-critical systems
- Simple single-purpose bots

---

## 8. Generalized Multi-Agent Framework

⭐ **Recommended for WhatsApp / High-Volume Platforms**

### Overview

Lightweight router with multiple specialized agents. Optimized for **minimal context** and **fast responses**. Each agent is independent Durable Object.

### Architecture

```typescript
// Lightweight router (UserSessionDO)
class UserSessionDO {
  recentMessages: Message[];  // Only last 5-10 messages
  activeAgent?: { type: string; agentId: string };
  
  async handleMessage(message: string) {
    // Fast intent classification (keyword matching first)
    const intent = await this.quickClassifyIntent(message);
    
    // Route to appropriate agent
    const agentType = this.selectAgent(intent);
    
    // Get or create agent DO
    const agentId = this.env.AGENTS.idFromName(
      `${this.userId}:${agentType}`
    );
    const agent = this.env.AGENTS.get(agentId);
    
    // Forward message with minimal context
    return await agent.handle(message, {
      recentMessages: this.recentMessages.slice(-5),
      intent
    });
  }
  
  // O(1) keyword matching (microseconds)
  quickClassifyIntent(message: string): Intent {
    const keywords = {
      'invoice': ['invoice', 'bill', 'charge'],
      'expense': ['expense', 'cost', 'spent'],
      'client': ['client', 'contact', 'customer'],
    };
    
    for (const [type, words] of Object.entries(keywords)) {
      if (words.some(w => message.toLowerCase().includes(w))) {
        return { type, confidence: 0.9 };
      }
    }
    
    // Fallback: fast AI (only if needed)
    return this.aiClassify(message);
  }
}

// Specialized agent (InvoiceAgentDO)
class InvoiceAgentDO {
  async handle(message: string, context: MinimalContext) {
    // Lazy load only required data
    const data = await this.lazyLoadData(message);
    
    // Execute operation with minimal prompt
    const result = await this.executeOperation(message, data);
    
    return result;
  }
  
  // Only fetch what's needed
  async lazyLoadData(message: string): Promise<any> {
    if (message.includes('edit invoice')) {
      // Only load that one invoice
      return await db.query(
        'SELECT * FROM invoices WHERE id = ? LIMIT 1',
        [extractedId]
      );
    }
    
    if (message.includes('create')) {
      // Only load company info
      return await db.query(
        'SELECT * FROM companies WHERE user_id = ? LIMIT 1',
        [this.userId]
      );
    }
    
    // Default: no data needed
    return null;
  }
}
```

### Performance Optimizations

```typescript
const PERFORMANCE_BUDGET = {
  intentClassification: 100,   // Keyword matching or fast AI
  dataFetch: 50,               // Single indexed query
  aiInference: 500,            // Minimal prompt
  formatting: 50,              // Response building
  total: 700                   // <700ms target
};

// Minimal prompt strategy
const prompt = `
  Extract invoice data from: "${message}"
  Return JSON only: {"client":"...","amount":500}
`;

// Cache hot data in KV
const cachedCompany = await env.KV.get(`company:${userId}`);
```

### Agent Registry

```typescript
const AGENTS = [
  { type: 'invoice', emoji: '📄', keywords: ['invoice', 'bill'] },
  { type: 'expense', emoji: '💰', keywords: ['expense', 'cost'] },
  { type: 'crm', emoji: '👤', keywords: ['client', 'contact'] },
  { type: 'reporting', emoji: '📊', keywords: ['report', 'revenue'] },
];
```

### Database Schema (Optimized)

```sql
-- Minimal indexes for fast queries
CREATE TABLE invoices (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  client_name TEXT NOT NULL,
  total REAL NOT NULL,
  status TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX idx_invoices_user_created 
  ON invoices(user_id, created_at DESC);

-- Only recent messages (auto-prune old ones)
CREATE TABLE messages (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  content TEXT NOT NULL,
  timestamp INTEGER NOT NULL
);
CREATE INDEX idx_messages_user_timestamp 
  ON messages(user_id, timestamp DESC);
```

### Advantages

✅ **Fast**: <700ms average response time
✅ **Scalable**: Each agent is independent DO
✅ **Cost-Efficient**: Minimal context, small prompts
✅ **Extensible**: Easy to add new agents
✅ **Multi-Agent**: Users can switch agents seamlessly
✅ **Low Latency**: Keyword routing + lazy loading

### Disadvantages

❌ **Limited Context**: May miss nuanced references
❌ **Cold Start**: First message to agent may be slower
❌ **Coordination**: Multiple agents need shared state

### Best For

- **WhatsApp chatbots** (high volume, cost-sensitive)
- Multi-feature platforms
- Real-time interactions
- Scalable production systems

### Not Ideal For

- Complex multi-step workflows requiring full context
- When natural language understanding is critical
- Low-volume, high-touch interactions

---

## Comparative Analysis

### Performance Comparison

| Architecture | Avg Latency | Context Size | Cost/Message | Scalability |
|-------------|-------------|--------------|--------------|-------------|
| State Machine | 500-1000ms | Medium | Medium | High |
| Intent-Router | 300-600ms | Small | Low | Very High |
| Task Stack | 600-1000ms | Medium | Medium | High |
| Conversation Graph | 800-1500ms | Large | High | Medium |
| Ambient Context | 1000-2000ms | Very Large | Very High | Low |
| Multi-Agent Swarm | 700-1200ms | Medium | Medium | High |
| Hybrid | 800-1500ms | Large | High | Medium |
| **Multi-Agent Framework** | **300-700ms** | **Minimal** | **Low** | **Very High** |

### Feature Comparison

| Architecture | Natural Conv | Topic Switching | Progress Tracking | Multi-Tasking | Complexity |
|-------------|--------------|-----------------|-------------------|---------------|------------|
| State Machine | ⭐⭐ | ⭐ | ⭐⭐⭐⭐⭐ | ⭐ | ⭐⭐⭐ |
| Intent-Router | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ | ⭐⭐ |
| Task Stack | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Conversation Graph | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Ambient Context | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| Multi-Agent Swarm | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| Hybrid | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Multi-Agent Framework** | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ |

---

## Decision Framework

### Choose **State Machine** if:

- ✅ You have a linear, multi-step workflow
- ✅ Progress visualization is critical
- ✅ Users are doing one thing at a time
- ✅ You need predictable behavior
- ❌ **Example**: Code generation (VibeSDK), onboarding flows, checkout

### Choose **Intent-Router** if:

- ✅ Conversations are free-form
- ✅ Users jump between topics frequently
- ✅ You need fast response times
- ✅ Each message is independent
- ❌ **Example**: Customer service chatbots, FAQ bots

### Choose **Task Stack** if:

- ✅ Users multitask frequently
- ✅ Tasks are long-running
- ✅ Resume/pause is important
- ✅ Users are power users
- ❌ **Example**: Project management tools, productivity apps

### Choose **Ambient Context** if:

- ✅ Budget allows expensive AI
- ✅ Natural conversation is paramount
- ✅ Volume is low
- ✅ Premium user experience
- ❌ **Example**: Executive assistants, high-touch support

### Choose **Multi-Agent Framework** if:

- ✅ You're building for WhatsApp/SMS
- ✅ High volume expected
- ✅ Cost efficiency matters
- ✅ You need <700ms responses
- ✅ Multiple features/domains
- ❌ **Example**: WhatsApp business tools, SMS services, Telegram bots

---

## VibeSDK's Choice: State Machine

### Why State Machine Works for VibeSDK

1. **Linear Workflow**: Code generation has clear phases (blueprint → implement → review → finalize)
2. **Progress Visibility**: Users want to see "Phase 3 of 7"
3. **Long-Running**: Apps take 10-30 minutes to generate
4. **Checkpointing**: Can resume after errors
5. **Quality Control**: Each phase has entry/exit validation

### Trade-offs Accepted

- ❌ Users can't easily "pause" and do something else
- ❌ Interruptions require queuing (`pendingUserInputs`)
- ❌ Rigid flow (can't skip phases)

### Mitigations

- ✅ Queue user messages instead of rejecting
- ✅ Allow interruption at phase boundaries
- ✅ WebSocket streaming for instant feedback
- ✅ Clear state visualization in UI

---

## Recommendations for Future Projects

### For WhatsApp Invoice Agent

**Recommended**: Multi-Agent Framework (#8)

**Rationale**:
- High volume expected → need low cost per message
- Multiple features (invoices, expenses, clients) → multi-agent
- Fast responses critical → <700ms target
- Users will switch topics → need flexibility

**Implementation**:
1. Lightweight UserSessionDO router
2. Specialized agents (InvoiceAgentDO, ExpenseAgentDO, etc.)
3. Keyword-first routing (fast)
4. Lazy data loading (minimal queries)
5. KV caching for hot data

### For Complex Code Generation (like VibeSDK)

**Recommended**: State Machine (#1)

**Rationale**:
- Linear workflow with clear stages
- Progress tracking important
- Quality gates between phases
- Long-running processes

### For Customer Service

**Recommended**: Intent-Router (#2)

**Rationale**:
- Free-form questions
- Quick answers needed
- Topic switching common
- Large knowledge base

### For Research/Exploration Tools

**Recommended**: Conversation Graph (#4)

**Rationale**:
- Non-linear exploration
- Need to return to previous topics
- Analytics on conversation patterns
- Complex problem-solving

---

## Implementation Checklist

### Before Choosing Architecture

- [ ] What's the primary use case? (transactional vs conversational)
- [ ] What's the expected message volume? (high vs low)
- [ ] What's the latency budget? (<500ms vs <2s)
- [ ] What's the cost budget? ($ per 1000 messages)
- [ ] Do users multitask? (yes vs no)
- [ ] Is workflow linear? (yes vs no)
- [ ] Is progress tracking important? (yes vs no)

### Performance Targets

- [ ] Intent classification: <100ms
- [ ] Data fetching: <50ms
- [ ] AI inference: <500ms
- [ ] Total response: <700ms

### Scalability Checklist

- [ ] Can handle 1000 msg/sec?
- [ ] Can handle 100k concurrent users?
- [ ] Cost scales linearly with usage?
- [ ] No single points of failure?

---

## Further Reading

- VibeSDK Implementation: `/worker/agents/core/simpleGeneratorAgent.ts`
- State Machine Pattern: Gang of Four Design Patterns
- Intent Classification: BERT, DistilBERT for fast classification
- Multi-Agent Systems: JADE framework, Agent-oriented programming
- Conversation Design: Google's Conversation Design resources

---

**Document Version**: 1.0  
**Last Updated**: October 2, 2025  
**Maintained By**: VibeSDK Team  
**Next Review**: January 2026
