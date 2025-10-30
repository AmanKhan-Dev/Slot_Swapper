
export enum EventStatus {
  BUSY = 'BUSY',
  SWAPPABLE = 'SWAPPABLE',
  SWAP_PENDING = 'SWAP_PENDING',
}

export enum SwapRequestStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Event {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  status: EventStatus;
  userId: string;
  user?: User;
}

export interface SwapRequest {
  id: string;
  requesterId: string;
  requesterSlotId: string;
  responderId: string;
  responderSlotId: string;
  status: SwapRequestStatus;
  requesterSlot?: Event;
  responderSlot?: Event;
}
