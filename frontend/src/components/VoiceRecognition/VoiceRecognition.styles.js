import styled from "styled-components";
import MicIconBase from "@mui/icons-material/Mic";
import MicOffIconBase from "@mui/icons-material/MicOff";

export const StyledMicIcon = styled(MicIconBase)`
  color: #4b0082; // Dark purple
`;

export const StyledMicOffIcon = styled(MicOffIconBase)`
  color: #4b0082; // Dark purple
`;

export const ErrorMessage = styled.p`
  color: ${({ theme }) => theme.colors.error || "red"};
  font-size: 0.875rem;
  margin-top: 0.5rem;
`;
