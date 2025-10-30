
import React, { useState, useEffect } from 'react';
import { Event, EventStatus } from '../types';
import { useAuth } from '../context/AuthContext';
import { getMyEvents } from '../services/mockApi';
import Modal from './Modal';
import { ArrowPathIcon } from '@heroicons/react/24/outline';

interface OfferSwapModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetSlotId: string | null;
  onConfirmSwap: (mySlotId: string, theirSlotId: string) => void;
}

const OfferSwapModal: React.FC<OfferSwapModalProps> = ({ isOpen, onClose, targetSlotId, onConfirmSwap }) => {
  const [mySwappableSlots, setMySwappableSlots] = useState<Event[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (isOpen && user) {
      setLoading(true);
      getMyEvents(user.id)
        .then(events => {
          setMySwappableSlots(events.filter(e => e.status === EventStatus.SWAPPABLE));
        })
        .finally(() => setLoading(false));
    } else {
        setMySwappableSlots([]);
        setSelectedSlotId(null);
    }
  }, [isOpen, user]);

  const handleConfirm = () => {
    if (selectedSlotId && targetSlotId) {
      onConfirmSwap(selectedSlotId, targetSlotId);
    }
  };
  
  const formatDateTime = (date: Date) => {
    return `${new Date(date).toLocaleDateString()} @ ${new Date(date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`;
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Offer a Slot to Swap">
      {loading ? (
        <p>Loading your slots...</p>
      ) : mySwappableSlots.length > 0 ? (
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Select one of your swappable slots to offer in exchange.</p>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {mySwappableSlots.map(slot => (
              <div
                key={slot.id}
                onClick={() => setSelectedSlotId(slot.id)}
                className={`p-3 border rounded-lg cursor-pointer transition-all ${selectedSlotId === slot.id ? 'border-primary bg-blue-50 ring-2 ring-primary' : 'border-gray-300 hover:border-blue-400'}`}
              >
                <p className="font-semibold text-gray-800">{slot.title}</p>
                <p className="text-sm text-gray-500">{formatDateTime(slot.startTime)}</p>
              </div>
            ))}
          </div>
          <div className="pt-4 flex justify-end">
            <button
              onClick={handleConfirm}
              disabled={!selectedSlotId}
              className="w-full bg-secondary text-white px-4 py-2 rounded-md hover:bg-primary transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ArrowPathIcon className="h-5 w-5"/>
              Confirm Swap Offer
            </button>
          </div>
        </div>
      ) : (
        <p>You have no swappable slots available. Go to your dashboard to mark a slot as swappable first.</p>
      )}
    </Modal>
  );
};

export default OfferSwapModal;
