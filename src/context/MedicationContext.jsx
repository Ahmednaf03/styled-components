import { createContext, useState, useEffect, useCallback } from "react";

export const MedicationContext = createContext();

export const MedicationProvider = ({ children }) => {

  const [medications, setMedications] = useState([]);

  // Get medications from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem("medications");
    if (stored) {
      setMedications(JSON.parse(stored));
    }
  }, []);

    // Save updated medications to local storage whenever they change
  useEffect(() => {
    localStorage.setItem("medications", JSON.stringify(medications));
  }, [medications]);

  // Add, delete, mark dose taken functions
  const addMedication = useCallback((med) => {
    setMedications(prev => [...prev, med]);
  }, []);

  const deleteMedication = useCallback((id) => {
    setMedications(prev => prev.filter(m => m.id !== id));
  }, []);

  // Mark dose as taken for today
const markDoseTaken = useCallback((id) => {

  const today = new Date().toISOString().split("T")[0];
  const timeNow = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  // iterate through prev meds
  setMedications(prev =>
    prev.map(med => {
        //if the id not match, returnas it is without changes
      if (med.id !== id) return med;

      // check if already taken today
      const alreadyTaken = med.history?.some(
        entry => entry.date === today
      );
      
      // if already taken, return med without changes
      if (alreadyTaken) return med;

      // if not already taken, add new entry to history
      return {
        // spread existing med data
        ...med,
        history: [
            // spread existing history or empty array if none
          ...(med.history || []),
          { date: today, time: timeNow, status: "taken" }
        ]
      };

    })
  );

}, []);

  return (
    <MedicationContext.Provider
      value={{
        medications,
        addMedication,
        deleteMedication,
        markDoseTaken
      }}
    >
      {children}
    </MedicationContext.Provider>
  );
};