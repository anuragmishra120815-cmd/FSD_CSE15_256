# FSD CSE 15

A collection of JavaScript, Node.js, HTTP, file-system, and Vite practice work completed during the Full Stack Development (FSD) course.

## Repository structure

```text
.
├── Exp1/                 # EventEmitter and event-loop examples
├── Exp2/                 # File-system CRUD practice
├── Exp3/                 # Basic HTTP server and request methods
├── classwork/            # In-class JavaScript and server exercises
├── vite-project/         # Vite starter and JavaScript practice
├── package.json          # Root Node.js dependencies and metadata
└── *.js                  # Additional JavaScript practice files
```

## Requirements

- Node.js (LTS recommended)
- npm

## Run the examples

Run commands from the repository root:

```bash
node Exp1/exp1_dom_events.js
node Exp1/exp1_event_loop.js
node Exp1/exp1_eventemitter.js
node Exp2/exp2_fs_crud.js
node Exp2/fs_crud_demo.js
node Exp3/server.js
```

For the HTTP server, open `http://localhost:3000` after starting it. Stop a running server with `Ctrl + C`.

The request-method example listens on port `3001`; run it separately and send a request to `http://localhost:3001`.

## Vite project

```bash
cd vite-project
npm install
npm run dev
```

## Notes

- Each experiment is intended to demonstrate a focused concept.
- Run server examples in separate terminals when needed because they keep running while listening for requests.
- The CRUD demo uses a temporary directory and removes only the files it creates.
