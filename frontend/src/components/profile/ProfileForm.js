import { useState } from "react";
import NameFieldGroup from "./form/NameFieldGroup";
import DateOfBirthField from "./form/DateOfBirthField";
import ExercisePreferencesField from "./form/ExercisePreferencesField";

const ProfileForm = ({
  profile,
  setProfile,
  voiceEnabled = false,
  handleVoiceInput = () => {},
}) => {
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
  });

  return (
    <>
      <NameFieldGroup
        profile={profile}
        setProfile={setProfile}
        errors={errors}
        setErrors={setErrors}
        handleVoiceInput={handleVoiceInput}
      />

      <DateOfBirthField
        profile={profile}
        setProfile={setProfile}
        error={errors.dateOfBirth}
        setError={(err) => setErrors((prev) => ({ ...prev, dateOfBirth: err }))}
        handleVoiceInput={handleVoiceInput}
      />

      <ExercisePreferencesField
        profile={profile}
        setProfile={setProfile}
        handleVoiceInput={handleVoiceInput}
      />
    </>
  );
};

export default ProfileForm;
