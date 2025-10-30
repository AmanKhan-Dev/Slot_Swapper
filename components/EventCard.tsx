
import React from 'react';
import { Event, EventStatus } from '../types';
import { CalendarIcon, ClockIcon, UserIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

interface EventCardProps {
  event: Event;
  onStatusChange?: (eventId: string, newStatus: EventStatus) => void;
  onRequestSwap?: (eventId: string) => void;
  isMarketplace?: boolean;
}

const statusStyles: { [key in EventStatus]: { bg: string; text: string; dot: string } } = {
  [EventStatus.BUSY]: { bg: 'bg-red-100', text: 'text-red-800', dot: 'bg-red-400' },
  [EventStatus.SWAPPABLE]: { bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-400' },
  [EventStatus.SWAP_PENDING]: { bg: 'bg-yellow-100', text: 'text-yellow-800', dot: 'bg-yellow-400' },
};

const formatDate = (date: Date) => new Date(date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
const formatTime = (date: Date) => new Date(date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true });

const EventCard: React.FC<EventCardProps> = ({ event, onStatusChange, onRequestSwap, isMarketplace = false }) => {
  const { bg, text, dot } = statusStyles[event.status];

  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col justify-between transition-transform hover:scale-105 duration-200">
      <div>
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-bold text-gray-800">{event.title}</h3>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
            <svg className={`-ml-0.5 mr-1.5 h-2 w-2 ${dot}`} fill="currentColor" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="3" />
            </svg>
            {event.status.replace('_', ' ')}
          </span>
        </div>
        <div className="mt-2 text-sm text-gray-500 space-y-2">
          <p className="flex items-center"><CalendarIcon className="h-4 w-4 mr-2" /> {formatDate(event.startTime)}</p>
          <p className="flex items-center"><ClockIcon className="h-4 w-4 mr-2" /> {formatTime(event.startTime)} - {formatTime(event.endTime)}</p>
          {isMarketplace && event.user && (
             <p className="flex items-center"><UserIcon className="h-4 w-4 mr-2" /> {event.user.name}</p>
          )}
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-end space-x-2">
        {!isMarketplace && onStatusChange && (
          <>
            {event.status === EventStatus.BUSY && (
              <button onClick={() => onStatusChange(event.id, EventStatus.SWAPPABLE)} className="text-xs font-semibold text-green-600 hover:text-green-800">
                Mark as Swappable
              </button>
            )}
            {event.status === EventStatus.SWAPPABLE && (
              <button onClick={() => onStatusChange(event.id, EventStatus.BUSY)} className="text-xs font-semibold text-red-600 hover:text-red-800">
                Mark as Busy
              </button>
            )}
          </>
        )}
        {isMarketplace && onRequestSwap && event.status === EventStatus.SWAPPABLE && (
          <button onClick={() => onRequestSwap(event.id)} className="w-full bg-secondary text-white px-4 py-2 rounded-md hover:bg-primary transition-colors flex items-center justify-center gap-2">
            <ArrowPathIcon className="h-5 w-5" /> Request Swap
          </button>
        )}
      </div>
    </div>
  );
};

export default EventCard;
