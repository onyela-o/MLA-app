import { useState, useEffect } from "react";
import { useFetchExercises } from "./useFetchExercises";
import { useUpdateExercise } from "./useUpdateExercise";

export const useExerciseEntries = (username, startDate, endDate) => {
  const [exercises, setExercises] = useState([]);
  const { fetchExercises, loading: fetchLoading, error: fetchError } = useFetchExercises();
  const { updateExercise, loading: updateLoading, error: updateError } = useUpdateExercise();

  useEffect(() => {
    const getData = async () => {
      if (username) {
        const data = await fetchExercises(username, startDate, endDate);
        setExercises(data);
      }
    };
    getData();
  }, [username, startDate, endDate]);

  const toggleEdit = (index) => {
    setExercises((prev) => {
      const copy = [...prev];
      copy[index].isEditing = !copy[index].isEditing;
      return copy;
    });
  };

  const updateField = (index, field, value) => {
    setExercises((prev) => {
      const updated = [...prev];
      updated[index][field] = value;
      return updated;
    });
  };

  const save = async (index) => {
    const success = await updateExercise(exercises[index]);
    if (success) toggleEdit(index);
  };

  return {
    exercises,
    setExercises,
    toggleEdit,
    updateField,
    save,
    fetchLoading,
    fetchError,
    updateLoading,
    updateError,
  };
};
