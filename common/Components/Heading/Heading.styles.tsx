import styled from 'styled-components';

export const HeadingWrapper = styled.div`
  width: 100%;
  background-color: ${({theme}) => theme.cloud};

  .max-container {
    max-width: 1366px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 40px 20px;
    margin: 0 auto;
    position: relative;
    z-index: 1;

    .info {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      position: relative;
      z-index: 3;

      @media screen and (max-width: 768px) {
        flex-direction: column;
        align-items: flex-start;
      }

      h3 {
        font-size: 22px;
        font-weight: 700;
        color: ${({theme}) => theme.secondary};
        margin-right: 10px;
        margin-bottom: 0;
        line-height: 2.3rem;
      }

      p {
        font-size: 16px;
        font-weight: 600;
        color: ${({theme}) => theme.orange};
      }

      button {
        background: ${({theme}) => theme.blue};
        border-radius: 5px;
        color: ${({theme}) => theme.bg};
        font-size: 12px;
        padding: 3px 6px;
        margin-left: 10px;
        transition: all 0.3s;

        &:hover {
          background-color: ${({theme}) => theme.primary} !important;
          color: ${({theme}) => theme.bg};
        }
      }
    }

    .transparent-icon {
      position: absolute;
      top: 15px;
      right: 20px;
      z-index: 2;

      svg {
        font-size: 80px;
        color: #18305412;
      }
    }
  }
`;
