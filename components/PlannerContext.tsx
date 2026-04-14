'use client';

import { createContext, useContext, useMemo, useState } from 'react';

type PlannerContextValue = {
  destination: string;
  setDestination: (value: string) => void;
  activeStep: number;
  setActiveStep: (step: number) => void;
  travellers: string;
  setTravellers: (value: string) => void;
  duration: string;
  setDuration: (value: string) => void;
  departureCity: string;
  setDepartureCity: (value: string) => void;
  departureDate: string;
  setDepartureDate: (value: string) => void;
  cities: string[];
  setCities: (value: string[]) => void;
  userName: string;
  setUserName: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  phone: string;
  setPhone: (value: string) => void;
};

const PlannerContext = createContext<PlannerContextValue | null>(null);

export function PlannerProvider({ children }: { children: React.ReactNode }) {
  const [activeStep, setActiveStep] = useState(0);
  const [destination, setDestination] = useState('');
  const [travellers, setTravellers] = useState('');
  const [duration, setDuration] = useState('');
  const [departureCity, setDepartureCity] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [cities, setCities] = useState<string[]>([]);
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const updateDestination = (value: string) => {
    setDestination(value);
    setTravellers('');
    setDuration('');
    setDepartureCity('');
    setDepartureDate('');
    setCities([]);
    setUserName('');
    setEmail('');
    setPhone('');
  };

  const value = useMemo(
    () => ({
      destination,
      setDestination: updateDestination,
      activeStep,
      setActiveStep,
      travellers,
      setTravellers,
      duration,
      setDuration,
      departureCity,
      setDepartureCity,
      departureDate,
      setDepartureDate,
      cities,
      setCities,
      userName,
      setUserName,
      email,
      setEmail,
      phone,
      setPhone,
    }),
    [
      destination,
      activeStep,
      travellers,
      duration,
      departureCity,
      departureDate,
      cities,
      userName,
      email,
      phone,
    ],
  );

  return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>;
}

export function usePlannerContext() {
  const context = useContext(PlannerContext);

  if (!context) {
    throw new Error('usePlannerContext must be used inside PlannerProvider');
  }

  return context;
}

