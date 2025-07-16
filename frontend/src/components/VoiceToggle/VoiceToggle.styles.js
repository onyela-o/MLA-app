import styled from "styled-components";
import Form from "react-bootstrap/Form";

export const StyledFormCheck = styled(Form.Check)`
  .form-check-input {
    width: 3em;
    height: 1.25em;
    background-color: ${({ checked }) => (checked ? "pink" : "#ed47bb")};
    border-color: ${({ checked }) => (checked ? "pink" : "#f54996")};
    cursor: pointer;
    transition: all 0.3s;
  }

  .form-check-input:checked {
    background-color: pink;
    border-color: pink;
  }

  .form-check-input:focus {
    box-shadow: 0 0 0 0.25rem rgba(245, 90, 155, 0.5);
  }

  .form-check-label {
    color: ${({ checked }) => (checked ? "hotpink" : "inherit")};
    font-weight: 500;
    margin-left: 0.5rem;
  }
`;

