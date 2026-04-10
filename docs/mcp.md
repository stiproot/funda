# Model Context Protocol

## Streamable HTTP Transport Deep Dive

1. The "Persistence" in the Heap. Because StreamableHTTPServerTransport is stateful, the server maintains an object in the Heap keyed by the mcp-session-id.

The Transport Object: Contains the JSON-RPC state machine, pending request IDs, and the res object (if an SSE stream is open).

The OS Level: The Node.js process has an Active Handle (a file descriptor) for the underlying TCP socket. As long as the client keeps the connection open, Libuv (the C++ library powering Node's I/O) keeps this handle in its interest list (using epoll on Linux or kqueue on macOS).

2. The Journey of a Tool Invocation
When the client sends a POST request to invoke a tool, here is the "Life of a Request" inside the runtime:

A. The Poll Phase (Libuv)
The request arrives as packets. The OS notifies Libuv that data is ready on that socket's file descriptor. Node enters the Poll Phase of the Event Loop. Libuv reads the data from the kernel buffer into a Node.js Buffer.

B. The Macrotask Queue (Task Queue)
Once the full HTTP request is parsed by the http module:

An emit('request') event is triggered.

The callback (your Express middleware/route) is placed on the Macrotask Queue (specifically the I/O callback queue).

When the Call Stack is empty, the Event Loop grabs this task and begins executing your Express logic.

C. The MCP Logic (Microtasks)
Inside your Express route, you call transport.handleRequest(req, res).

The SDK parses the JSON-RPC.

If the tool handler is async (which it almost always is), the execution hits an await.

The remainder of your tool logic is then scheduled in the Microtask Queue (Promise queue).

Crucial Distinction: The initial receipt of the request is a Macrotask, but the resolution of the tool's internal logic and the subsequent JSON-RPC response usually happens via Microtasks.

