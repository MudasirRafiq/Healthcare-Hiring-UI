import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
  ScheduleEvent, 
  Preceptor, 
  initialScheduleEvents,
  PaymentMethod,
} from '../data/scheduleData';

interface ScheduleContextType {
  // Events
  events: ScheduleEvent[];
  addEvent: (event: Omit<ScheduleEvent, 'id'>) => void;
  removeEvent: (eventId: string) => void;
  getEventsForDate: (date: string) => ScheduleEvent[];
  getEventsByType: (type: ScheduleEvent['type'] | 'all' | 'my-schedule') => ScheduleEvent[];
  
  // Booking flow
  selectedPreceptor: Preceptor | null;
  setSelectedPreceptor: (preceptor: Preceptor | null) => void;
  selectedDate: string | null;
  setSelectedDate: (date: string | null) => void;
  selectedTime: string | null;
  setSelectedTime: (time: string | null) => void;
  selectedPaymentMethod: PaymentMethod | null;
  setSelectedPaymentMethod: (method: PaymentMethod | null) => void;
  
  // Booking actions
  confirmBooking: () => boolean;
  resetBooking: () => void;
  
  // Calendar state
  currentMonth: Date;
  setCurrentMonth: (date: Date) => void;
  calendarSelectedDate: string;
  setCalendarSelectedDate: (date: string) => void;
}

const ScheduleContext = createContext<ScheduleContextType | undefined>(undefined);

export function ScheduleProvider({ children }: { children: ReactNode }) {
  // Events state
  const [events, setEvents] = useState<ScheduleEvent[]>(initialScheduleEvents);
  
  // Booking flow state
  const [selectedPreceptor, setSelectedPreceptor] = useState<Preceptor | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null);
  
  // Calendar state
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [calendarSelectedDate, setCalendarSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  
  // Add new event
  const addEvent = (eventData: Omit<ScheduleEvent, 'id'>) => {
    const newEvent: ScheduleEvent = {
      ...eventData,
      id: `evt-${Date.now()}`,
    };
    setEvents((prev) => [...prev, newEvent]);
  };
  
  // Remove event
  const removeEvent = (eventId: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== eventId));
  };
  
  // Get events for a specific date
  const getEventsForDate = (date: string): ScheduleEvent[] => {
    return events
      .filter((e) => e.date === date)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };
  
  // Get events by type
  const getEventsByType = (type: ScheduleEvent['type'] | 'all' | 'my-schedule'): ScheduleEvent[] => {
    if (type === 'all' || type === 'my-schedule') {
      return [...events].sort((a, b) => {
        const dateCompare = a.date.localeCompare(b.date);
        if (dateCompare !== 0) return dateCompare;
        return a.startTime.localeCompare(b.startTime);
      });
    }
    return events
      .filter((e) => e.type === type)
      .sort((a, b) => {
        const dateCompare = a.date.localeCompare(b.date);
        if (dateCompare !== 0) return dateCompare;
        return a.startTime.localeCompare(b.startTime);
      });
  };
  
  // Confirm booking and create event
  const confirmBooking = (): boolean => {
    if (!selectedPreceptor || !selectedDate || !selectedTime) {
      return false;
    }
    
    // Parse time to get end time (1 hour later)
    const startParts = selectedTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!startParts) return false;
    
    let hours = parseInt(startParts[1]);
    const minutes = startParts[2];
    const period = startParts[3].toUpperCase();
    
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    
    const startTime = `${hours.toString().padStart(2, '0')}:${minutes}`;
    const endHours = (hours + 1) % 24;
    const endTime = `${endHours.toString().padStart(2, '0')}:${minutes}`;
    
    const newEvent: Omit<ScheduleEvent, 'id'> = {
      title: `Session with ${selectedPreceptor.name}`,
      date: selectedDate,
      startTime,
      endTime,
      type: 'preceptor',
      preceptorId: selectedPreceptor.id,
      preceptorName: selectedPreceptor.name,
      description: `${selectedPreceptor.specialty.join(', ')} session`,
      isOnline: true,
    };
    
    addEvent(newEvent);
    return true;
  };
  
  // Reset booking state
  const resetBooking = () => {
    setSelectedPreceptor(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setSelectedPaymentMethod(null);
  };
  
  return (
    <ScheduleContext.Provider
      value={{
        events,
        addEvent,
        removeEvent,
        getEventsForDate,
        getEventsByType,
        selectedPreceptor,
        setSelectedPreceptor,
        selectedDate,
        setSelectedDate,
        selectedTime,
        setSelectedTime,
        selectedPaymentMethod,
        setSelectedPaymentMethod,
        confirmBooking,
        resetBooking,
        currentMonth,
        setCurrentMonth,
        calendarSelectedDate,
        setCalendarSelectedDate,
      }}
    >
      {children}
    </ScheduleContext.Provider>
  );
}

export function useSchedule() {
  const context = useContext(ScheduleContext);
  if (context === undefined) {
    throw new Error('useSchedule must be used within a ScheduleProvider');
  }
  return context;
}
