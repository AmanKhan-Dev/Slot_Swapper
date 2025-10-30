
import { User, Event, EventStatus, SwapRequest, SwapRequestStatus } from '../types';

// --- MOCK DATABASE ---
let users: User[] = [
  { id: 'user-1', name: 'Alice', email: 'alice@example.com' },
  { id: 'user-2', name: 'Bob', email: 'bob@example.com' },
  { id: 'user-3', name: 'Charlie', email: 'charlie@example.com' },
];

let events: Event[] = [
  { id: 'event-1', userId: 'user-1', title: 'Team Meeting', startTime: new Date('2024-07-23T10:00:00'), endTime: new Date('2024-07-23T11:00:00'), status: EventStatus.SWAPPABLE },
  { id: 'event-2', userId: 'user-1', title: 'Doctor Appointment', startTime: new Date('2024-07-24T14:00:00'), endTime: new Date('2024-07-24T15:00:00'), status: EventStatus.BUSY },
  { id: 'event-3', userId: 'user-2', title: 'Focus Block', startTime: new Date('2024-07-25T09:00:00'), endTime: new Date('2024-07-25T11:00:00'), status: EventStatus.SWAPPABLE },
  { id: 'event-4', userId: 'user-2', title: 'Lunch with Client', startTime: new Date('2024-07-23T12:00:00'), endTime: new Date('2024-07-23T13:00:00'), status: EventStatus.BUSY },
  { id: 'event-5', userId: 'user-3', title: 'Project Brainstorm', startTime: new Date('2024-07-26T15:00:00'), endTime: new Date('2024-07-26T16:30:00'), status: EventStatus.SWAPPABLE },
  { id: 'event-6', userId: 'user-1', title: 'Yoga Class', startTime: new Date('2024-07-25T18:00:00'), endTime: new Date('2024-07-25T19:00:00'), status: EventStatus.SWAPPABLE },
];

let swapRequests: SwapRequest[] = [];
// --- END MOCK DATABASE ---

const simulateDelay = <T,>(data: T, delay: number = 500): Promise<T> => {
  return new Promise(resolve => setTimeout(() => resolve(JSON.parse(JSON.stringify(data))), delay));
};

// --- AUTH MOCKS ---
export const mockLogin = async (email: string): Promise<{ user: User, token: string } | null> => {
  const user = users.find(u => u.email === email);
  if (user) {
    return simulateDelay({ user, token: `mock-jwt-for-${user.id}` });
  }
  return simulateDelay(null);
};

export const mockSignUp = async (name: string, email: string): Promise<{ user: User, token: string } | null> => {
    if (users.some(u => u.email === email)) {
        return null;
    }
    const newUser: User = { id: `user-${Date.now()}`, name, email };
    users.push(newUser);
    return simulateDelay({ user: newUser, token: `mock-jwt-for-${newUser.id}` });
}


// --- EVENT MOCKS ---
export const getMyEvents = async (userId: string): Promise<Event[]> => {
  const myEvents = events.filter(e => e.userId === userId).sort((a,b) => a.startTime.getTime() - b.startTime.getTime());
  return simulateDelay(myEvents);
};

export const createEvent = async (userId: string, title: string, startTime: Date, endTime: Date): Promise<Event> => {
  const newEvent: Event = {
    id: `event-${Date.now()}`,
    userId,
    title,
    startTime,
    endTime,
    status: EventStatus.BUSY,
  };
  events.push(newEvent);
  return simulateDelay(newEvent);
};

export const updateEventStatus = async (eventId: string, status: EventStatus): Promise<Event> => {
  const event = events.find(e => e.id === eventId);
  if (!event) throw new Error("Event not found");
  event.status = status;
  return simulateDelay(event);
};

// --- SWAP MOCKS ---
export const getSwappableSlots = async (userId: string): Promise<Event[]> => {
  const otherUsersSlots = events
    .filter(e => e.userId !== userId && e.status === EventStatus.SWAPPABLE)
    .map(event => ({
      ...event,
      user: users.find(u => u.id === event.userId)
    }))
    .sort((a,b) => a.startTime.getTime() - b.startTime.getTime());
  return simulateDelay(otherUsersSlots);
};

export const createSwapRequest = async (mySlotId: string, theirSlotId: string): Promise<SwapRequest> => {
    const mySlot = events.find(e => e.id === mySlotId);
    const theirSlot = events.find(e => e.id === theirSlotId);

    if (!mySlot || !theirSlot || mySlot.status !== EventStatus.SWAPPABLE || theirSlot.status !== EventStatus.SWAPPABLE) {
        throw new Error("One or both slots are not available for swapping.");
    }

    mySlot.status = EventStatus.SWAP_PENDING;
    theirSlot.status = EventStatus.SWAP_PENDING;

    const newRequest: SwapRequest = {
        id: `swap-${Date.now()}`,
        requesterId: mySlot.userId,
        requesterSlotId: mySlot.id,
        responderId: theirSlot.userId,
        responderSlotId: theirSlot.id,
        status: SwapRequestStatus.PENDING,
    };
    swapRequests.push(newRequest);
    return simulateDelay(newRequest);
};

export const getSwapRequests = async (userId: string): Promise<{ incoming: SwapRequest[], outgoing: SwapRequest[] }> => {
    const incoming = swapRequests.filter(r => r.responderId === userId && r.status === SwapRequestStatus.PENDING);
    const outgoing = swapRequests.filter(r => r.requesterId === userId && r.status === SwapRequestStatus.PENDING);
    
    const enrichRequest = (req: SwapRequest) => ({
      ...req,
      requesterSlot: events.find(e => e.id === req.requesterSlotId),
      responderSlot: events.find(e => e.id === req.responderSlotId),
    });

    return simulateDelay({
      incoming: incoming.map(enrichRequest),
      outgoing: outgoing.map(enrichRequest)
    });
};

export const respondToSwapRequest = async (requestId: string, accept: boolean): Promise<SwapRequest> => {
    const request = swapRequests.find(r => r.id === requestId);
    if (!request) throw new Error("Request not found");

    const requesterSlot = events.find(e => e.id === request.requesterSlotId);
    const responderSlot = events.find(e => e.id === request.responderSlotId);

    if (!requesterSlot || !responderSlot) throw new Error("Slots not found for this request");

    if (accept) {
        request.status = SwapRequestStatus.ACCEPTED;
        
        // The core swap logic: exchange userIds
        const tempUserId = requesterSlot.userId;
        requesterSlot.userId = responderSlot.userId;
        responderSlot.userId = tempUserId;
        
        // Set status back to BUSY
        requesterSlot.status = EventStatus.BUSY;
        responderSlot.status = EventStatus.BUSY;
    } else {
        request.status = SwapRequestStatus.REJECTED;

        // Set status back to SWAPPABLE
        requesterSlot.status = EventStatus.SWAPPABLE;
        responderSlot.status = EventStatus.SWAPPABLE;
    }

    return simulateDelay(request);
};
