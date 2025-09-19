import styled from 'styled-components';

export const Container = styled.div`
  .customer-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 20px;
    padding: 50px 30px;

    @media screen and (max-width: 993px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media screen and (max-width: 577px) {
      grid-template-columns: 1fr;
    }

    .single-person {
      flex: 1;
      padding: 15px;
      border-radius: 10px;
      box-shadow: rgb(9 30 66 / 25%) 0px 4px 8px -2px,
        rgb(9 30 66 / 8%) 0px 0px 0px 1px;

      .head {
        display: flex;
        align-items: center;

        .img {
          border: 2px solid ${({ theme }) => theme.secondPrimary};
          border-radius: 40px;
          display: flex;
          align-items: center;
          padding: 8px 5px;
          margin-right: 10px;
        }

        .content {
          display: flex;
          flex-direction: column;

          h2 {
            color: #005;
            font-size: 20px;

            @media screen and (max-width: 577px) {
              font-size: 16px;
            }
          }

          p {
            font-size: 13px;
            color: ${({ theme }) => theme.selectClr};
          }

          .rating {
            width: 70%;
            display: flex;
            align-items: center;

            svg {
              color: ${({ theme }) => theme.secondPrimary};
              font-size: 22px;
              margin-right: 10px;
            }
          }
        }
      }

      .body-content {
        padding: 25px 0 15px;

        p {
          font-size: 14px;
          font-weight: 300;
          color: ${({ theme }) => theme.selectClr};
          margin: 0;
        }
      }

      .footer {
        width: 65%;
        display: flex;
        align-items: center;
        justify-content: space-between;

        h3 {
          font-size: 13px;
          color: ${({ theme }) => theme.selectClr};
        }

        p {
          font-size: 11px;
          color: ${({ theme }) => theme.selectClr};
        }
      }
    }
  }
`;
