import styled from 'styled-components';

// export const BookingsContainer = styled.div`
//   background-color: ${({theme}) => theme.inputClr};
//   border-radius: 4px;
//   padding: 10px 20px;

//   .title {
//     padding: 10px 0 0;

//     .flex {
//       display: flex;
//       align-items: center;
//       justify-content: space-between;

//       .info-btns {
//         display: flex;
//         align-items: center;

//         .active {
//           background-color: ${({theme}) => theme.primary} !important;
//         }

//         button:last-child {
//           margin-right: 0;
//         }

//         button {
//           font-size: 15px;
//           background-color: ${({theme}) => theme.secondary} !important;
//           border-radius: 4px;
//           padding: 10px;
//           color: #fff;
//           margin-right: 10px;
//         }
//       }
//     }

//     .underline {
//       display: flex;
//       align-items: center;
//       margin: 10px 0 0;

//       .bold-underline {
//         flex: 0.2;
//         height: 3px;
//         background-color: ${({theme}) => theme.primary};
//       }

//       .light-underline {
//         flex: 2;
//         height: 1px;
//         background-color: ${({theme}) => theme.grey};
//       }
//     }

//     h3 {
//       font-size: 20px;
//       font-weight: 800;
//       color: ${({theme}) => theme.secondary};
//     }
//   }
// `;
// export const CompleteBookingsContainer = styled.div`
//   width: 100%;
//   .single-booking-item {
//     display: flex;
//     align-items: center;
//     padding: 15px;
//     margin-top: 10px;
//     background-color: #fff;
//     border-radius: 10px;
//     box-shadow: rgb(9 30 66 / 25%) 0px 4px 8px -2px,
//       rgb(9 30 66 / 8%) 0px 0px 0px 1px;

//     .history-wrapper {
//       flex: 2;
//       .image {
//       }

//       .details {
//         .row:last-child {
//           margin: 0;
//         }
//         .row {
//           display: flex;
//           align-items: center;
//           margin-bottom: 5px;

//           .col {
//             display: flex;
//             align-items: center;
//           }

//           h3 {
//             font-size: 18px;
//             font-weight: 700;
//             text-transform: capitalize;
//             color: ${({theme}) => theme.secondary};
//           }

//           h4 {
//             font-size: 16px;
//             font-weight: 400;
//             margin-right: 5px;
//           }

//           .detail-btn {
//             button {
//               border-radius: 4px;
//               background-color: ${({theme}) => theme.secondPrimary};
//               color: #fff;
//               margin-left: 5px;
//             }
//           }
//         }
//       }
//     }

//     .status-and-btns-group {
//       flex: 1;
//       display: flex;
//       flex-direction: column;
//       align-items: center;

//       .status {
//         display: flex;
//         align-items: center;
//         margin-bottom: 10px;

//         h3 {
//           font-size: 18px;
//           font-weight: 700;
//           text-transform: capitalize;
//           color: red;
//         }

//         .active {
//           color: ${({theme}) => theme.secondary} !important;
//         }

//         h4 {
//           font-size: 16px;
//           font-weight: 400;
//           margin-right: 5px;
//         }
//       }

//       .btns-container {
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         flex-wrap: wrap;

//         button {
//           font-size: 14px;
//           padding: 5px 10px;
//           color: #fff;
//           text-transform: capitalize;
//           border-radius: 4px;
//           margin-bottom: 10px;
//         }

//         .cancel {
//           background-color: #cc0404;
//         }

//         .amend {
//           background-color: ${({theme}) => theme.secondPrimary};
//           margin-right: 10px;
//         }

//         .extend {
//           background-color: ${({theme}) => theme.secondary};
//           margin-right: 10px;
//         }

//         .view-procedure {
//           background-color: ${({theme}) => theme.blue};
//           margin: 0;
//         }

//         .add-service-review {
//           background-color: ${({theme}) => theme.primary};
//           margin: 0;
//         }
//       }
//     }
//   }
// `;

// export const InCompleteBookingsContainer = styled.div`
//   width: 100%;
//   .single-booking-item {
//     padding: 15px;
//     margin-top: 10px;
//     background-color: #fff;
//     border-radius: 10px;
//     box-shadow: rgb(9 30 66 / 25%) 0px 4px 8px -2px,
//       rgb(9 30 66 / 8%) 0px 0px 0px 1px;

//     .image {
//     }

//     .details {
//       .row:last-child {
//         margin: 0;
//       }
//       .row {
//         display: flex;
//         align-items: center;
//         margin-bottom: 5px;

//         .col {
//           display: flex;
//           align-items: center;
//         }

//         h3 {
//           font-size: 18px;
//           font-weight: 700;
//           text-transform: capitalize;
//           color: ${({theme}) => theme.secondary};
//         }

//         h4 {
//           font-size: 16px;
//           font-weight: 400;
//           margin-right: 5px;
//         }

//         .detail-btn {
//           button {
//             border-radius: 4px;
//             background-color: ${({theme}) => theme.secondPrimary};
//             color: #fff;
//             margin-left: 5px;
//           }
//         }
//       }
//     }

//     .btn-container {
//     }
//   }
// `;

// export const CancelledBookingsContainer = styled.div`
//   width: 100%;
//   .single-booking-item {
//     padding: 15px;
//     margin-top: 10px;
//     background-color: #fff;
//     border-radius: 10px;
//     box-shadow: rgb(9 30 66 / 25%) 0px 4px 8px -2px,
//       rgb(9 30 66 / 8%) 0px 0px 0px 1px;

//     .image {
//     }

//     .details {
//       .row:last-child {
//         margin: 0;
//       }
//       .row {
//         display: flex;
//         align-items: center;
//         margin-bottom: 5px;

//         .col {
//           display: flex;
//           align-items: center;
//         }

//         h3 {
//           font-size: 18px;
//           font-weight: 700;
//           text-transform: capitalize;
//           color: ${({theme}) => theme.secondary};
//         }

//         h4 {
//           font-size: 16px;
//           font-weight: 400;
//           margin-right: 5px;
//         }

//         .detail-btn {
//           button {
//             border-radius: 4px;
//             background-color: ${({theme}) => theme.secondPrimary};
//             color: #fff;
//             margin-left: 5px;
//           }
//         }
//       }
//     }

//     .btn-container {
//     }
//   }
// `;

// export const AmendModalContainer = styled.div`
//   form {
//     padding: 0 20px 20px;
//     .title {
//       padding: 10px 0 0;

//       .underline {
//         display: flex;
//         align-items: center;
//         margin: 10px 0 0;

//         .bold-underline {
//           flex: 0.2;
//           height: 3px;
//           background-color: ${({theme}) => theme.primary};
//         }

//         .light-underline {
//           flex: 2;
//           height: 1px;
//           background-color: ${({theme}) => theme.grey};
//         }
//       }

//       h3 {
//         font-size: 20px;
//         font-weight: 800;
//         color: ${({theme}) => theme.secondary};
//       }
//     }

//     .dashed-border {
//       margin-top: 20px;
//       padding: 10px 20px 20px;
//       border: 3px dashed ${({theme}) => theme.secondPrimary};
//       border-radius: 4px;

//       .extend-label {
//         border: 1px solid ${({theme}) => theme.primary};
//         border-radius: 4px;
//         background-color: #ffc10733;
//         padding: 10px 5px;
//         text-align: center;

//         p {
//           font-size: 14px;
//           color: #392c03;

//           button {
//             font-weight: 800;
//             color: ${({theme}) => theme.blue};
//             background-color: transparent;
//           }
//         }
//       }
//     }

//     .grid-3 {
//       grid-template-columns: repeat(3, 1fr) !important;
//       grid-column-gap: 20px;
//     }

//     .input-group {
//       display: grid;
//       grid-template-columns: repeat(2, 1fr);
//       grid-column-gap: 20px;
//       margin-top: 10px;

//       div {
//         margin-bottom: 0 !important;
//       }

//       .single-field {
//         display: flex;
//         flex-direction: column;

//         label {
//           font-size: 16px;
//           color: ${({theme}) => theme.secondary};
//           margin: 0 0 5px;
//         }

//         .react-datepicker__input-container input {
//           width: 100%;
//           border: 1px solid #bbb;
//           border-radius: 4px;
//           padding: 10px;
//           height: 40px;
//           font-size: 16px;
//           color: ${({theme}) => theme.selectClr};
//           border: 1px solid #bbb;
//         }

//         select {
//           border: 1px solid #bbb;
//           border-radius: 4px;
//           padding: 10px;
//           height: 40px;
//           font-size: 16px;
//           color: ${({theme}) => theme.selectClr};
//           border: 1px solid #bbb;
//         }
//       }
//     }

//     .accept-checkbox-field {
//       margin: 10px 0;
//       label {
//         display: flex;
//         align-items: center;

//         span {
//           font-size: 16px;
//           color: ${({theme}) => theme.secondary};
//         }

//         input {
//           width: 16px;
//           height: 16px;
//           margin: -3px 5px 0 0;
//         }
//       }

//       /* .error-label {
//       font-size: 13px;
//       color: red;
//     }
//     .d-none {
//       display: none !important;
//     } */
//     }

//     .btn-container {
//       padding: 10px 0;

//       button {
//         font-size: 16px;
//         color: #fff;
//         background-color: ${({theme}) => theme.secondary};
//         border-radius: 4px;
//         padding: 7px 25px;
//         text-transform: capitalize;
//       }
//     }
//   }

//   .amend-section-content {
//     padding: 0 20px;
//     h2 {
//       font-size: 25px;
//       color: ${({theme}) => theme.secondary};
//       margin: 0 0 5px;

//       @media screen and (max-width: 769px) {
//         font-size: 20px;
//         margin: 15px 0;
//       }

//       span {
//         font-size: 20px;
//         color: ${({theme}) => theme.secondPrimary};
//       }
//     }

//     p {
//       font-size: 16px;
//       color: ${({theme}) => theme.selectClr};
//       margin: 15px 0 0;

//       @media screen and (max-width: 577px) {
//         font-size: 14px;
//         margin: 10px 0;
//       }

//       strong {
//         color: ${({theme}) => theme.secondary};
//       }
//     }

//     ul {
//       padding: 0 15px;
//       @media screen and (max-width: 577px) {
//         padding: 0;
//       }

//       li {
//         font-size: 16px;
//         color: ${({theme}) => theme.selectClr};
//         margin: 10px 0 0;

//         @media screen and (max-width: 577px) {
//           font-size: 14px;
//           margin: 10px 0;
//         }

//         strong {
//           color: ${({theme}) => theme.secondary};
//           margin-right: 5px;
//         }
//       }
//     }
//   }
// `;

// export const ExtendModalContainer = styled.div`
//   form {
//     padding: 0 20px 20px;
//     .title {
//       padding: 10px 0 0;

//       .underline {
//         display: flex;
//         align-items: center;
//         margin: 10px 0 0;

//         .bold-underline {
//           flex: 0.2;
//           height: 3px;
//           background-color: ${({theme}) => theme.primary};
//         }

//         .light-underline {
//           flex: 2;
//           height: 1px;
//           background-color: ${({theme}) => theme.grey};
//         }
//       }

//       h3 {
//         font-size: 20px;
//         font-weight: 800;
//         color: ${({theme}) => theme.secondary};
//       }
//     }

//     .dashed-border {
//       margin-top: 20px;
//       padding: 10px 20px 20px;
//       border: 3px dashed ${({theme}) => theme.secondPrimary};
//       border-radius: 4px;

//       .extend-label {
//         border: 1px solid ${({theme}) => theme.primary};
//         border-radius: 4px;
//         background-color: #ffc10733;
//         padding: 10px 5px;
//         text-align: center;

//         p {
//           font-size: 14px;
//           color: #392c03;

//           button {
//             font-weight: 800;
//             color: ${({theme}) => theme.blue};
//             background-color: transparent;
//           }
//         }
//       }
//     }

//     .grid-3 {
//       grid-template-columns: repeat(3, 1fr) !important;
//       grid-column-gap: 20px;
//     }

//     .input-group {
//       display: grid;
//       grid-template-columns: repeat(2, 1fr);
//       grid-column-gap: 20px;
//       margin-top: 10px;

//       div {
//         margin-bottom: 0 !important;
//       }

//       .single-field {
//         display: flex;
//         flex-direction: column;

//         label {
//           font-size: 16px;
//           color: ${({theme}) => theme.secondary};
//           margin: 0 0 5px;
//         }

//         .react-datepicker__input-container input {
//           width: 100%;
//           border: 1px solid #bbb;
//           border-radius: 4px;
//           padding: 10px;
//           height: 40px;
//           font-size: 16px;
//           color: ${({theme}) => theme.selectClr};
//           border: 1px solid #bbb;
//         }

//         select {
//           border: 1px solid #bbb;
//           border-radius: 4px;
//           padding: 10px;
//           height: 40px;
//           font-size: 16px;
//           color: ${({theme}) => theme.selectClr};
//           border: 1px solid #bbb;
//         }
//       }
//     }

//     .btn-container {
//       padding: 10px 0;

//       button {
//         font-size: 16px;
//         color: #fff;
//         background-color: ${({theme}) => theme.secondary};
//         border-radius: 4px;
//         padding: 7px 25px;
//         text-transform: capitalize;
//       }
//     }
//   }

//   .amend-section-content {
//     padding: 0 20px;
//     h2 {
//       font-size: 25px;
//       color: ${({theme}) => theme.secondary};
//       margin: 0 0 5px;

//       @media screen and (max-width: 769px) {
//         font-size: 20px;
//         margin: 15px 0;
//       }

//       span {
//         font-size: 20px;
//         color: ${({theme}) => theme.secondPrimary};
//       }
//     }

//     p {
//       font-size: 16px;
//       color: ${({theme}) => theme.selectClr};
//       margin: 15px 0 0;

//       @media screen and (max-width: 577px) {
//         font-size: 14px;
//         margin: 10px 0;
//       }

//       strong {
//         color: ${({theme}) => theme.secondary};
//       }
//     }

//     ul {
//       padding: 0 15px;
//       @media screen and (max-width: 577px) {
//         padding: 0;
//       }

//       li {
//         font-size: 16px;
//         color: ${({theme}) => theme.selectClr};
//         margin: 10px 0 0;

//         @media screen and (max-width: 577px) {
//           font-size: 14px;
//           margin: 10px 0;
//         }

//         strong {
//           color: ${({theme}) => theme.secondary};
//           margin-right: 5px;
//         }
//       }
//     }
//   }
// `;
