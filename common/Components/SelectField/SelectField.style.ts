import styled from 'styled-components';

export const Select = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;

  label {
    font-size: 16px;
    color: ${({theme}) => theme.secondary};
    margin: 0 0 5px;
  }

  select {
    border: 1px solid #bbb;
    border-radius: 4px;
    padding: 10px;
    height: 40px;
    font-size: 16px;
    color: ${({theme}) => theme.selectClr};
    border: 1px solid #bbb;
  }

  .error-label {
    font-size: 13px;
    color: red;
  }
  .border {
    border: 1px solid red;
  }
  .border-none {
    border: 1px solid #bbb;
  }
  .d-none {
    display: none !important;
  }
`;
