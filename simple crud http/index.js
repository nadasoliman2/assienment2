let port = 5000;
const http = require('node:http');

let users = [];
let nextId = 1; 

function setserver(port) {
  const server = http.createServer((req, res) => {
    const { url, method } = req;
    console.log({ url, method });

    if (url === "/user" && method === 'POST') {
      let data = '';

      req.on('data', (chunk) => {
        data += chunk;
      });

      req.on('end', () => {
        try {
          const newUser = JSON.parse(data);
          const { name, age, email } = newUser;

          const exists = users.find(user => user.email === email);

          if (exists) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: "Email already exists." }));
          } else {
            newUser.id = nextId++;
            users.push(newUser);

            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: "User added successfully."}));
          }
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ message: "Invalid JSON" }));
        }
      });

    } 
    else if (url === "/user" && method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(users));
    } 
    else if (url.startsWith("/user/") && method === 'GET') {
      const idStr = url.split("/")[2]; 
      const userId = parseInt(idStr);

      const user = users.find(u => u.id === userId);

      if (user) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(user));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: "User not found" }));
      }
    } 
  else if (url.startsWith("/user/") && method === 'DELETE') {
  const idStr = url.split("/")[2];
  const userId = parseInt(idStr);

  const exists = users.find(u => u.id === userId);

  if (!exists) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: "User Id not found" }));
    return;
  }

  users = users.filter(u => u.id !== userId);

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: "User deleted successfully" }));
}
  else if (url.startsWith("/user/") && method === "PATCH") {
  const idStr = url.split("/")[2];
  const userId = parseInt(idStr);

  let body = "";

  req.on("data", (chunk) => {
    body += chunk;
  });

  req.on("end", () => {
    const index = users.findIndex(u => u.id === userId);

    if (index === -1) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "User ID not found" }));
      return;
    }

    const updates = JSON.parse(body);

    
    users[index] = { 
      ...users[index],   
      ...updates         
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users[index]));
  });
}

  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`Server is running on port ${port}`);
  });
}

setserver(port);
// 1. What is the Node.js Event Loop? 
// The Event Loop is the core mechanism in Node.js that allows it to handle asynchronous, non-blocking operations.
// It continuously checks the call stack, processes callbacks, timers, I/O events, and executes queued tasks in different phases, enabling Node.js to run single-threaded but perform concurrent tasks.
// 2. What is Libuv and What Role Does It Play in Node.js?

// Libuv is a C library used internally by Node.js to provide an event loop and a thread pool.
// It handles low-level operations like asynchronous file system tasks, TCP/UDP networking, DNS, timers, and OS-level abstractions that allow Node.js to perform non-blocking I/O.
// 3. How Does Node.js Handle Asynchronous Operations Under the Hood?

// Node.js delegates async operations like I/O, networking, file access, and DNS lookups to libuv.
// Libuv either uses the event loop (for sockets, timers) or the thread pool (for expensive operations), and once done, it queues the callback to the Event Loop to be executed when the call stack is free.
// 4. Difference Between Call Stack, Event Queue, and Event Loop

// Call Stack: Executes JavaScript code line-by-line (function calls).

// Event Queue (Callback Queue): Stores callbacks waiting to be executed after async operations finish.

// Event Loop: The controller that checks if the call stack is empty, then moves tasks from the event queue into the stack for execution.
// 5. What is the Node.js Thread Pool and How to Set Its Size? 

// The Thread Pool is a group of background threads provided by libuv to handle heavy operations like file I/O, crypto, compression, and DNS.
