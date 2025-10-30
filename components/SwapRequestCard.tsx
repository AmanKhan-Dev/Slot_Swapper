
import React from 'react';
import { SwapRequest } from '../types';
import { ArrowDownIcon, ArrowUpIcon, CheckIcon, XMarkIcon, ClockIcon } from '@heroicons/react/24/solid';

interface SwapRequestCardProps {
  request: SwapRequest;
  type: 'incoming' | 'outgoing';
  onRespond?: (requestId: string, accepted: boolean) => void;
}

const formatDate = (date: Date) => new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const formatTime = (date: Date) => new Date(date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true });

const SlotInfo: React.FC<{ slot: SwapRequest['requesterSlot'] | SwapRequest['responderSlot'], label: string, icon: React.ElementType }> = ({ slot, label, icon: Icon }) => {
    if (!slot) return null;
    return (
        <div className="flex items-start space-x-3">
            <Icon className="h-5 w-5 text-gray-400 mt-1" />
            <div>
                <p className="text-sm font-medium text-gray-500">{label}</p>
                <p className="font-semibold text-gray-800">{slot.title}</p>
                <p className="text-sm text-gray-600">{formatDate(slot.startTime)} at {formatTime(slot.startTime)}</p>
            </div>
        </div>
    );
}

const SwapRequestCard: React.FC<SwapRequestCardProps> = ({ request, type, onRespond }) => {

  const mySlot = type === 'incoming' ? request.responderSlot : request.requesterSlot;
  const theirSlot = type === 'incoming' ? request.requesterSlot : request.responderSlot;
  
  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
        <div className="space-y-4">
            <SlotInfo slot={theirSlot} label="Their Slot" icon={ArrowDownIcon} />
            <SlotInfo slot={mySlot} label="Your Slot" icon={ArrowUpIcon} />
        </div>

        {type === 'incoming' && onRespond && (
            <div className="mt-4 pt-4 border-t flex justify-end space-x-2">
                <button 
                    onClick={() => onRespond(request.id, false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 flex items-center gap-1"
                >
                    <XMarkIcon className="h-4 w-4"/> Reject
                </button>
                <button 
                    onClick={() => onRespond(request.id, true)}
                    className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 flex items-center gap-1"
                >
                   <CheckIcon className="h-4 w-4"/> Accept
                </button>
            </div>
        )}

        {type === 'outgoing' && (
             <div className="mt-4 pt-4 border-t flex items-center text-sm text-yellow-600">
                <ClockIcon className="h-4 w-4 mr-2"/>
                Pending response...
            </div>
        )}
    </div>
  );
};

export default SwapRequestCard;
