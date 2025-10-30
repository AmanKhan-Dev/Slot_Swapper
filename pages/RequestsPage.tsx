
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getSwapRequests, respondToSwapRequest } from '../services/mockApi';
import { SwapRequest } from '../types';
import SwapRequestCard from '../components/SwapRequestCard';

const RequestsPage: React.FC = () => {
  const [incoming, setIncoming] = useState<SwapRequest[]>([]);
  const [outgoing, setOutgoing] = useState<SwapRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchRequests = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { incoming, outgoing } = await getSwapRequests(user.id);
      setIncoming(incoming);
      setOutgoing(outgoing);
    } catch (error) {
      console.error("Failed to fetch swap requests:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleResponse = async (requestId: string, accepted: boolean) => {
    try {
      await respondToSwapRequest(requestId, accepted);
      // alert(`Request ${accepted ? 'accepted' : 'rejected'}.`);
      fetchRequests();
    } catch (error) {
      console.error("Failed to respond to swap request:", error);
      alert('There was an error responding to the request.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Swap Requests</h1>
      {loading ? (
        <p>Loading requests...</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2 mb-4">Incoming Requests</h2>
            {incoming.length > 0 ? (
              <div className="space-y-4">
                {incoming.map(req => (
                  <SwapRequestCard key={req.id} request={req} type="incoming" onRespond={handleResponse} />
                ))}
              </div>
            ) : (
              <p className="text-gray-500">You have no incoming swap requests.</p>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2 mb-4">Outgoing Requests</h2>
            {outgoing.length > 0 ? (
              <div className="space-y-4">
                {outgoing.map(req => (
                  <SwapRequestCard key={req.id} request={req} type="outgoing" />
                ))}
              </div>
            ) : (
              <p className="text-gray-500">You have no outgoing swap requests.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestsPage;
