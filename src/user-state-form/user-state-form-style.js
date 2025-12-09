import styled from "styled-components";

export const FormContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  h1 {
    text-align: center;
    margin-bottom: 20px;
    color: #333;
    span {
      color: #007bff;
    }
  }

  form {
    display: flex;
    flex-direction: column;
  }

  .form-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 15px;
    gap: 10px;

    @media (max-width: 768px) {
      flex-direction: column;
    }
  }

  .form-group {
    flex: 1;
    display: flex;
    flex-direction: column;

    label {
      margin-bottom: 5px;
      font-weight: bold;
      color: #555;
    }

    input,
    select {
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;

      &:focus {
        outline: none;
        border-color: #007bff;
      }
    }
  }

  .mobile-group {
    display: flex;
    align-items: center;
    gap: 10px;

    select {
      flex: 0 0 80px;
    }

    input {
      flex: 1;
    }
  }

  .password-group {
    position: relative;

    .toggle-password {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      cursor: pointer;
      font-size: 16px;
    }
  }

  .password-requirements {
    list-style: none;
    padding: 0;
    margin: 10px 0;

    li {
      font-size: 12px;
      color: #666;
      margin-bottom: 5px;
    }
  }

  .submit-btn {
    padding: 12px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 16px;
    cursor: pointer;
    margin-top: 20px;

    &:hover {
      background-color: #0056b3;
    }
  }
`;
