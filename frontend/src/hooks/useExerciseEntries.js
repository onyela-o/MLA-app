import { useState, useEffect } from "react";
import { useFetchExercises } from "./useFetchExercises";
import { useUpdateExercise } from "./useUpdateExercise";
import { useDeleteExercise } from "./useDeleteExercise";

export const useExerciseEntries = (username, startDate, endDate) => {
  const [exercises, setExercises] = useState([]);
  const { fetchExercises, loading: fetchLoading, error: fetchError } = useFetchExercises();
  const { updateExercise, loading: updateLoading, error: updateError } = useUpdateExercise();
  const { deleteExercise, loading: deleteLoading, error: deleteError } = useDeleteExercise();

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
    if (!exercises[index]) {
      return;
    }
    const success = await updateExercise(exercises[index]);
    if (success) {
      toggleEdit(index);
      const updatedExercises = await fetchExercises(username, startDate, endDate);
      setExercises(updatedExercises);
    }
  };

  const deleteAnExercise = async (index) => {
    if (!exercises[index]) {
      return;
    }
    const success = await deleteExercise(exercises[index]);
    if (success) {
      const updatedExercises = await fetchExercises(username, startDate, endDate);
      setExercises(updatedExercises);
    }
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
    deleteAnExercise,
    deleteLoading,
    deleteError,
  };
};
