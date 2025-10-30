
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getMyEvents, updateEventStatus, createEvent } from '../services/mockApi';
import { Event, EventStatus } from '../types';
import EventCard from '../components/EventCard';
import Modal from '../components/Modal';
import { PlusIcon } from '@heroicons/react/24/solid';

const DashboardPage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventStart, setNewEventStart] = useState('');
  const [newEventEnd, setNewEventEnd] = useState('');
  const { user } = useAuth();

  const fetchEvents = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const myEvents = await getMyEvents(user.id);
      setEvents(myEvents);
    } catch (error) {
      console.error("Failed to fetch events:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleStatusChange = async (eventId: string, newStatus: EventStatus) => {
    await updateEventStatus(eventId, newStatus);
    fetchEvents();
  };
  
  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user && newEventTitle && newEventStart && newEventEnd) {
      await createEvent(user.id, newEventTitle, new Date(newEventStart), new Date(newEventEnd));
      setNewEventTitle('');
      setNewEventStart('');
      setNewEventEnd('');
      setIsModalOpen(false);
      fetchEvents();
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-blue-900 transition-colors flex items-center gap-2">
            <PlusIcon className="h-5 w-5"/>
          Create Event
        </button>
      </div>

      {loading ? (
        <p>Loading your schedule...</p>
      ) : events.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-lg shadow">
          <h3 className="text-xl font-semibold text-gray-700">Your schedule is empty.</h3>
          <p className="text-gray-500 mt-2">Click "Create Event" to add a new slot to your calendar.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map(event => (
            <EventCard key={event.id} event={event} onStatusChange={handleStatusChange} />
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Event">
        <form onSubmit={handleCreateEvent} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
            <input type="text" id="title" value={newEventTitle} onChange={e => setNewEventTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
          </div>
          <div>
            <label htmlFor="start" className="block text-sm font-medium text-gray-700">Start Time</label>
            <input type="datetime-local" id="start" value={newEventStart} onChange={e => setNewEventStart(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
          </div>
           <div>
            <label htmlFor="end" className="block text-sm font-medium text-gray-700">End Time</label>
            <input type="datetime-local" id="end" value={newEventEnd} onChange={e => setNewEventEnd(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
          </div>
          <div className="flex justify-end pt-2">
             <button type="submit" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-blue-900 transition-colors">Create</button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default DashboardPage;
