import styled from "styled-components";
import Form from "react-bootstrap/Form";

export const StyledFormCheck = styled(Form.Check)`
  .form-check-input {
    width: 3em;
    height: 1.25em;
    background-color: ${({ checked, theme }) =>
      checked ? theme.colors.toggleChecked : theme.colors.toggleUnchecked};
    border-color: ${({ checked, theme }) =>
      checked ? theme.colors.toggleChecked : theme.colors.toggleBorder};
    cursor: pointer;
    transition: all 0.3s;
  }

  .form-check-input:checked {
    background-color: ${({ theme }) => theme.colors.toggleChecked};
    border-color: ${({ theme }) => theme.colors.toggleChecked};
  }

  .form-check-input:focus {
    box-shadow: 0 0 0 0.25rem ${({ theme }) => theme.colors.toggleFocusShadow};
  }

  .form-check-label {
    color: ${({ checked, theme }) => (checked ? theme.colors.toggleLabelChecked : "inherit")};
    font-weight: 500;
    margin-left: 0.5rem;
  }
`;
