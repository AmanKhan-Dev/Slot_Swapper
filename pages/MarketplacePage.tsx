
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getSwappableSlots, createSwapRequest } from '../services/mockApi';
import { Event } from '../types';
import EventCard from '../components/EventCard';
import OfferSwapModal from '../components/OfferSwapModal';

const MarketplacePage: React.FC = () => {
  const [swappableSlots, setSwappableSlots] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetSlotId, setTargetSlotId] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchSwappableSlots = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const slots = await getSwappableSlots(user.id);
      setSwappableSlots(slots);
    } catch (error) {
      console.error("Failed to fetch swappable slots:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchSwappableSlots();
  }, [fetchSwappableSlots]);

  const handleRequestSwap = (theirSlotId: string) => {
    setTargetSlotId(theirSlotId);
    setIsModalOpen(true);
  };

  const handleConfirmSwap = async (mySlotId: string, theirSlotId: string) => {
    try {
      await createSwapRequest(mySlotId, theirSlotId);
      // alert('Swap request sent!');
    } catch (error) {
      console.error(error);
      alert('Failed to send swap request.');
    } finally {
      setIsModalOpen(false);
      setTargetSlotId(null);
      fetchSwappableSlots();
    }
  };


  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Marketplace</h1>
      <p className="text-gray-600 mb-6">Browse slots other users have made available for swapping.</p>

      {loading ? (
        <p>Loading available slots...</p>
      ) : swappableSlots.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-lg shadow">
          <h3 className="text-xl font-semibold text-gray-700">The marketplace is empty.</h3>
          <p className="text-gray-500 mt-2">Check back later for new swappable slots!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {swappableSlots.map(event => (
            <EventCard
              key={event.id}
              event={event}
              isMarketplace={true}
              onRequestSwap={handleRequestSwap}
            />
          ))}
        </div>
      )}
      <OfferSwapModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        targetSlotId={targetSlotId}
        onConfirmSwap={handleConfirmSwap}
      />
    </div>
  );
};

export default MarketplacePage;
