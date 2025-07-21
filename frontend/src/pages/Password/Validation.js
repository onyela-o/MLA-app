export const validatePassword = (password) => {
  if (password.length < 6)
    return { valid: false, error: "Password must be at least 6 characters." };
  if (!/[A-Z]/.test(password))
    return { valid: false, error: "Password must include an uppercase letter." };
  if (!/[0-9]/.test(password)) return { valid: false, error: "Password must include a number." };
  return { valid: true, error: "" };
};
