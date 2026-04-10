# JS

- Call Stack: where the engine keeps track of function execution. When a function is invoked, it gets pushed onto the stack.
- Web APIs / Node APIs: these are provided by the environment, not the JS engine itself. They handle things like `setTimeout`, `fetch` requests, or `DOM` events.
- The CallBack Queue (Task Queue): when an async operation finishes, its callback function is sent here to wait.
- The Microtask Queue: a special, high-priority queue, for things like `Promise` and `MutationObserver`.

## Event Loop

The event loop has one simple job. It constantly monitors the Call Stack and Queues.

1. Check the Call Stack. If there **is** code running, the loop waits.
    - The loop waits because of the fundamental nature of the single-threadedness of the engine.
    - In multi-threaded environments, like C++, the OS uses **Preemtive Scheduling**, which means the OS can forcibly pause a thread, to allow the execution of another. This is **Context Switching**.
    - Javascript is **Cooperative**. The "Main Thread" is a single loop of execution. If the Call Stack is currently processing a function, the CPU is physically occupied with those instructions.
        - **Run-to-completion**: JS guarentees that once a function starts, it runs until it finishes (reaches the end or a `return`). The Event Loop is literally "blocked" because the single thread is executing stack frames.
        - **The Saftey Mechanism**: if the Event Loops were to "interupt" the Call Stack and inject a callback in the middle of a function, it could cause race conditions where variables change unexpectedly in the middle of executing the current stack frames. By waiting for the Call Stack to empty JS ensures a predictable environment.

2. If the stack is empty it looks at the Microtask Queue. It will execute *every single* task in this queue before moving on.
3. Once the Microtask Queue is cleared, it looks at the Callback Queue. It takes the first task in line and pushes it onto the Call Stack, and the process starts over.

The Engine (V8) owns the Microtask Queue, but the Environment (Node/Browser) owns the Callback/Macrotask Queue.

Timer Heap

---

Qs:
    - "It will execute every single task before moving on" - technically it is moving the task onto the Call Stack (which does the executing), it (the loop) does not do the executing?
    - How does an async operation's callback make it to the Callback Queue exactly?
    - What is a `MutationObserver`, can you compare it to other structures in other languages, C# or Rust for example?
    - When we say the "Call Stack is currently executing", in order to get a better and more indepth mental model, is this similar to the JVM or the .NET Runtime ie. a VM-like execution environment?
    - My understanding of "user-space schedular" means because it is a single thread, running in user-space, that processes stack frames sequentially

    - Why does the Event Loops wait if there is code running in the Call Stack? I assume this is because new work, whether it is from the Call Stack or the Queues (Callback or Microtask), can only be sheduled if the Call Stack is not already busy.
