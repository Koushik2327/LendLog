# LendLog

LendLog is a personal lending tracker for books, tools, and other items you lend out. It records who borrowed each item, when they borrowed it, and when it is due back.

## Features

- Add, view, edit, and delete loan records.
- Mark items as returned directly from the list.
- See the number of records matching the current search and filters.
- Search by item or borrower name, ignoring case.
- Filter by Borrowed, Returned, or Overdue.
- Clear filters to reset both the search and selected status.
- Automatically flag outstanding loans after their due date.
- Validate input in the frontend and backend.
- Show error messages and ask for confirmation before deletion.
- Use the responsive interface on desktop and mobile devices.
- Store records in MongoDB across sessions.

## Technologies

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas with the official Node.js driver |
| API communication | Axios |
| API testing | Postman |
| Code checks | ESLint |
| AI development | Code0 with Codex as the AI provider |
| Version control | Git and GitHub |

## Architecture

The React app uses Axios to send requests to the Express REST API under `/api/items`. In development, Vite proxies those requests to Express on port 5000. Express validates writes and stores loan records in the `lendlog.items` MongoDB collection. The frontend calculates overdue status from the due date and return status.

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

3. Create `backend/.env` and set `MONGO_URI`. This example uses a local MongoDB instance. For MongoDB Atlas, create a database user, add your IP address to the Network Access allowlist, and set `MONGO_URI` in `backend/.env` to the cluster connection URI.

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

## REST API Endpoints

The local collection URL is `http://localhost:5000/api/items`.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/items` | Retrieve all loan records. |
| POST | `/api/items` | Create a loan with status Borrowed. |
| PUT | `/api/items/:id` | Update a loan or mark it as returned. |
| DELETE | `/api/items/:id` | Delete a loan. |

### HTTP response codes

| Code | Meaning |
| --- | --- |
| 200 | Retrieval, update, or deletion succeeded. |
| 201 | The API created the loan and returned its ID. |
| 400 | Invalid input or malformed item ID. |
| 404 | No item matches the supplied ID. |
| 500 | The server could not complete the operation. |

### Input validation

- Send JSON with nonblank `itemName` and `borrowerName` strings.
- Supply valid calendar dates in `YYYY-MM-DD` format for `borrowedDate` and `returnDate`. The return date can equal or follow the borrowed date.
- Use a valid MongoDB ObjectId for updates and deletions.
- For PUT, send all four fields plus `status`, either `Borrowed` or `Returned`. To mark a loan as returned, keep its details and set `status` to `Returned`.
- The frontend displays **Overdue** when a borrowed item's return date is earlier than today in the browser's local time. MongoDB stores only **Borrowed** and **Returned**.

## Short demo

1. Click **Add Item**. Enter **Java Book** as the item, **Alex** as the borrower, today's date as the borrowed date, and a future due date. Save the record.
2. Search for **Alex** and select **Borrowed**. The book appears in the filtered list.
3. Click **Return** on the book. Switch to **Returned** to see the updated record, then click **Clear filters** to restore the full list.

## Application Screenshots

### Dashboard

![Loan list with a record count and status controls](screenshots/dashboard.png)

### Add Item

![Form for creating a loan](screenshots/add-item.png)

### Edit Item

![Form for editing an existing loan](screenshots/edit-item.png)

### Search and Status Filtering

The built frontend loaded three sample records from a local test server. Searching for **Alex** and selecting **Borrowed** left one match.

![Java Book is the only borrowed item matching Alex](screenshots/search-filter.png)

### Responsive Interface

![LendLog on a narrow screen](screenshots/responsive.png)

### Postman API Testing

![Postman shows a 201 Created response and a new item ID for POST /api/items](screenshots/api-testing.png)

## Testing

The table lists expected results for manual checks. The Postman capture documents a successful creation, and the filter capture shows the combined search and status check with sample data.

| Test case | Expected result |
| --- | --- |
| Add a valid item | The API returns 201 and a new ID. |
| Retrieve items | The list displays all stored loans with filters cleared. |
| Edit an item | The updated details persist after reload. |
| Mark an item as returned | Its status changes to Returned. |
| Delete an item | Cancel keeps the record. Confirm removes it. |
| Submit empty required fields | The form displays a validation error. |
| Submit an impossible date or an earlier return date | The API returns 400. |
| Update or delete with a malformed ID | The API returns 400 Bad Request. |
| Search by item or borrower | Partial matches appear regardless of case. |
| Filter by status | Only records with the selected display status appear. |
| Clear filters | The search is empty and All statuses is selected. |
| Refresh the application | Stored records remain available. |
| Test the mobile layout | Controls fit the screen and the footer stacks at 500 px and below. |

Both frontend checks passed. Run them from the repository root.

```sh
npm run lint --prefix frontend
npm run build --prefix frontend
```

## AI Development Experience – Code0

The four reviews used **Code0** in Visual Studio Code with **Codex** as the AI provider and **Code-Zero** as the development agent. The linked screenshots show the original prompts and review findings.

### Activity 1 – Search and status filters

**[Code0 prompt and review](screenshots/code0-activity-1.png)** – Check case-insensitive search, combined filters, reset behavior, keyboard navigation, and selected and focus states without adding libraries.

**Recommendation.** Code0 reported seven passing checks and suggested making the selected status more distinctive.

**Independent verification and outcome.** The Chrome sample check returned only Java Book for Alex with Borrowed selected. Source inspection confirmed that search trims whitespace, Clear filters resets both values, and the native radio buttons have separate checked and keyboard focus styles. Stronger selection styling remains an option.

### Activity 2 – React effect and ESLint review

**[Code0 prompt and review](screenshots/code0-activity-2.png)** – Trace the initial data load and refreshes after writes in App.jsx. Check redundant state updates, lint issues, and error handling.

**Recommendations.** Guard against stale responses, distinguish a successful write from a failed refresh, and handle empty or non-JSON responses.

**Independent verification and outcome.** The built app loaded sample data. The mount effect calls `loadItems`, and the save, return, and delete handlers call `reloadItems`. ESLint and the production build passed. Live database refreshes and failure scenarios still need end-to-end checks.

### Activity 3 – Responsive footer and UI review

**[Code0 prompt and review](screenshots/code0-activity-3.png)** – Check footer alignment, spacing, branding, copyright, and responsiveness across desktop, tablet, and mobile widths.

**Recommendation.** Code0 found the existing plain CSS suitable. Its browser launch failed, so the review relied on layout rules and text measurements.

**Independent verification and outcome.** The 1440 px Chrome capture shows the two footer columns aligned with the main content. The CSS sets a 1280 px maximum width and stacks the columns at 500 px and below. The existing layout was retained. Tablet behavior was assessed from CSS only.

### Activity 4 – GitHub and security review

**[Code0 prompt and review](screenshots/code0-activity-4.png)** – Check Git exclusions, dependency installation, architecture, and startup instructions for public submission.

**Recommendation.** Code0 flagged partial coverage of alternate environment filenames in the ignore rules.

**Independent verification and outcome.** GitHub served the repository without authentication. `git ls-files` and `git check-ignore` confirmed that both lockfiles are tracked and that Git excludes `backend/.env`, both dependency directories, and `frontend/dist`. The setup instructions now cover Atlas access. Check ignore rules before using another environment filename.

### Learning experience

The filter review showed why a combined test matters. Two records matched Alex, but only one also matched Borrowed. The React review highlighted a separate issue that lint cannot detect. A write can succeed even if the next read fails. The existing native controls and footer CSS were retained, while stronger selection styling and refresh error handling remain follow-up work.
