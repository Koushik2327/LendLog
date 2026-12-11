# LendLog

LendLog is a personal lending tracker for books, tools, and other items you lend out. It records who borrowed each item, when they borrowed it, and when it is due back.

## Features

- Add, edit, and delete loan records.
- Mark items as returned from the list.
- Search for an item by its name or the borrower's name.
- Filter by Borrowed, Returned, or Overdue. Clear filters to reset the search and status.
- See overdue loans automatically when their due date has passed and the item is still out.
- Store loan records in MongoDB so they persist across sessions.

## Technologies

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express |
| Database | MongoDB using the official Node.js driver |
| Code checks | ESLint |

## Architecture

The React app sends requests to the Express REST API under `/api/items`. In development, Vite proxies those requests to Express on port 5000. Express validates writes and stores loan records in the `lendlog.items` MongoDB collection. The frontend calculates overdue status from the due date and return status.

```mermaid
flowchart LR
    Browser["React app"] -->|"/api/items"| Vite["Vite dev proxy"]
    Vite --> Express["Express API · port 5000"]
    Express --> MongoDB[("MongoDB · lendlog.items")]
```

## Setup

1. Install Git and Node.js 24 LTS (which includes npm). Have a MongoDB connection URI ready from a local instance or MongoDB Atlas.
2. Clone the repository and install both sets of dependencies.

   ```sh
   git clone https://github.com/Koushik2327/LendLog.git
   cd LendLog
   npm ci --prefix backend
   npm ci --prefix frontend
   ```

3. Create `backend/.env` and set `MONGO_URI`. This example uses a local MongoDB instance. For Atlas, use the connection string from your cluster.

   ```dotenv
   MONGO_URI=mongodb://127.0.0.1:27017
   ```

   Git ignores `backend/.env` so your connection credentials stay local.

## Run locally

From the repository root, start the backend in one terminal.

```sh
cd backend
node --env-file=.env server.js
```

From the repository root in a second terminal, start Vite.

```sh
cd frontend
npm run dev
```

Open [LendLog locally](http://localhost:5173), or use the URL Vite prints if that port is busy.

Run the frontend lint check and production build with these commands from the repository root.

```sh
npm run lint --prefix frontend
npm run build --prefix frontend
```

## Short demo

1. Click **Add Item**. Enter **Java Book** as the item, **Alex** as the borrower, today's date as the borrowed date, and a future due date. Save the record.
2. Search for **Alex** and select **Borrowed**. The book appears in the filtered list.
3. Click **Return** on the book. Switch to **Returned** to see the updated record, then click **Clear filters** to restore the full list.

## AI development experience

The Code0 development tasks below were completed with Codex, the AI coding assistant used in this workspace. I described the changes I wanted, and the assistant inspected the relevant files, implemented the changes, and reported the verification results.

1. **Search and status filters** — Styled the search field, replaced the status dropdown with visible keyboard-accessible options, and added clear selected and focus states.
2. **React effect lint fix** — Removed redundant loading and error updates from the initial fetch while preserving refreshes after changes. Verified with lint and a production build.
3. **Responsive footer** — Aligned the footer with the main content, balanced branding and copyright on desktop, and stacked both on smaller screens.
4. **GitHub setup** — Initialized Git, verified that local credentials and generated files were ignored, and pushed the first commit to GitHub.
