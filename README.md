# SlotSwapper

SlotSwapper is a peer-to-peer time-slot scheduling application. Users can mark their busy calendar slots as "swappable," allowing other users to request a trade with one of their own swappable slots.

## Tech Stack

- **Frontend:** React, TypeScript
- **Styling:** Tailwind CSS (via CDN in `index.html`)
- **Routing:** React Router
- **Icons:** Heroicons
- **Development Server:** Vite
- **Backend:** A mock API is implemented in `services/mockApi.ts` to simulate backend functionality and manage data in-memory. This allows for a full-featured demonstration of the frontend without requiring a live backend service.

## Key Features

- User authentication (Login/Sign Up).
- A personal dashboard to view, create, and manage calendar events.
- Ability to mark events as 'BUSY' or 'SWAPPABLE'.
- A marketplace to view swappable slots from other users.
- A request system to propose, accept, or reject swaps.
- A responsive UI that works on mobile and desktop.

## How to Run Locally

This project is set up to run with [Vite](https://vitejs.dev/).

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Setup and Installation

1.  **Save the project files** to a new directory on your local machine.

2.  **Navigate to the project directory** in your terminal:
    ```bash
    cd path/to/slotswapper
    ```

3.  **Install the necessary dependencies:**
    ```bash
    npm install
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```

5.  **Open the application:**
    Once the server is running, it will output a local URL (usually `http://localhost:5173`). Open this URL in your web browser to use the application.

## API Endpoints (Mocked)

The application uses a mock API service located at `services/mockApi.ts`. This service simulates the behavior of a real backend API for demonstration purposes.

- `mockLogin(email)`: Authenticates a user.
- `mockSignUp(name, email)`: Creates a new user.
- `getMyEvents(userId)`: Fetches all events for the current user.
- `createEvent(...)`: Creates a new event for the user.
- `updateEventStatus(eventId, status)`: Changes the status of an event (e.g., to `SWAPPABLE`).
- `getSwappableSlots(userId)`: Fetches all swappable slots from other users.
- `createSwapRequest(mySlotId, theirSlotId)`: Initiates a new swap request.
- `getSwapRequests(userId)`: Fetches all incoming and outgoing swap requests for the user.
- `respondToSwapRequest(requestId, accept)`: Allows a user to accept or reject an incoming request.
