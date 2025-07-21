import { useState } from "react";
import styled from "styled-components";

const GsiButton = styled.button`
  -moz-user-select: none;
  -webkit-user-select: none;
  -ms-user-select: none;
  -webkit-appearance: none;
  background-color: #131314;
  background-image: none;
  border: 1px solid #8e918f;
  border-radius: 4px;
  box-sizing: border-box;
  color: #e3e3e3;
  cursor: pointer;
  font-family: "Roboto", arial, sans-serif;
  font-size: 14px;
  height: 40px;
  letter-spacing: 0.25px;
  outline: none;
  overflow: hidden;
  padding: 0 12px;
  position: relative;
  text-align: center;
  transition:
    background-color 0.218s,
    border-color 0.218s,
    box-shadow 0.218s;
  vertical-align: middle;
  white-space: nowrap;
  width: 100%;
  max-width: 400px;
  min-width: min-content;
  display: flex;
  align-items: center;

  &:hover {
    box-shadow:
      0 1px 2px 0 rgba(60, 64, 67, 0.3),
      0 1px 3px 1px rgba(60, 64, 67, 0.15);
  }

  &:disabled {
    cursor: default;
    background-color: #13131461;
    border-color: #8e918f1f;
  }

  &:disabled .icon,
  &:disabled .label {
    opacity: 0.38;
  }

  &:not(:disabled):active .state,
  &:not(:disabled):focus .state {
    background-color: white;
    opacity: 0.12;
  }

  &:not(:disabled):hover .state {
    background-color: white;
    opacity: 0.08;
  }
`;

const Icon = styled.img`
  height: 20px;
  margin-right: 12px;
  min-width: 20px;
  width: 20px;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
  height: 100%;
  justify-content: space-between;
  position: relative;
  width: 100%;
`;

const Label = styled.span`
  flex-grow: 1;
  font-family: "Roboto", arial, sans-serif;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: top;
`;

const StateOverlay = styled.div`
  transition: opacity 0.218s;
  bottom: 0;
  left: 0;
  opacity: 0;
  position: absolute;
  right: 0;
  top: 0;
`;

const GoogleButtonWrapper = styled.div`
  margin-top: 12px;
  display: flex;
  justify-content: center;
`;

export const GoogleAuthButton = ({ onClick, mode = "login" }) => {
  const [imageLoaded, setImageLoaded] = useState(true);
  const handleImageError = () => setImageLoaded(false);
  if (!imageLoaded) return null;

  const labelText = mode === "signup" ? "Sign up with Google" : "Sign in with Google";
  return (
    <GoogleButtonWrapper>
      <GsiButton onClick={onClick}>
        <ContentWrapper>
          <Icon
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="icon"
            onError={handleImageError}
          />
          <Label className="label">{labelText}</Label>
          <StateOverlay className="state" />
        </ContentWrapper>
      </GsiButton>
    </GoogleButtonWrapper>
  );
};
