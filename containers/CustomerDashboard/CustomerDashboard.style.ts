import styled from 'styled-components';

// export const DashboardContainer = styled.div`
//   max-width: 1366px;
//   margin: 0 auto;
//   padding: 40px;

//   .wrapper {
//     background-color: ${({theme}) => theme.inputClr};
//     border-radius: 12px;
//     padding: 20px;

//     .row {
//       display: flex;
//       align-items: center;
//       justify-content: space-between;
//     }

//     .text-label {
//       background-color: ${({theme}) => theme.bg};
//       border-left: 3px solid ${({theme}) => theme.primary};
//       border-radius: 4px;
//       padding: 20px 40px;
//       margin-top: 20px;

//       p {
//         font-size: 17px;
//         color: #0000009e;
//       }
//     }
//   }

//   .tabs-container {
//     display: flex;
//     margin: 20px 0 0;

//     .tabs {
//       flex: 2;
//       margin-right: 20px;
//     }
//   }
// `;

// export const ProfileContainer = styled.div`
//   flex: 1.5;
//   display: flex;
//   align-items: center;

//   .user-img {
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     padding: 5px;
//     border: 4px solid ${({theme}) => theme.primary};
//     border-radius: 50%;
//     margin-right: 20px;
//   }

//   .details {
//     h3 {
//       font-size: 20px;
//       color: ${({theme}) => theme.blue};
//       margin-bottom: 10px;
//     }

//     .status {
//       display: flex;
//       align-items: center;

//       h4 {
//         font-size: 14px;
//         color: #0000009e;
//       }

//       button {
//         font-size: 14px;
//         font-weight: 500;
//         background-color: ${({theme}) => theme.blue};
//         border-radius: 4px;
//         color: ${({theme}) => theme.bg};
//         margin-left: 10px;

//         &:hover {
//           background-color: ${({theme}) => theme.primary};
//         }
//       }
//     }

//     ul {
//       padding: 0;
//       margin-top: 10px;

//       li:last-child {
//         margin: 0;
//       }

//       li {
//         display: flex;
//         align-items: center;
//         margin-bottom: 10px;

//         svg {
//           margin-right: 10px;
//           color: ${({theme}) => theme.blue};
//         }

//         p {
//           font-size: 14px;
//         }
//       }
//     }
//   }
// `;

// export const FeaturesContainer = styled.div`
//   flex: 2;
//   display: flex;
//   align-items: center;
//   padding-left: 20px;

//   div {
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     margin-right: 15px;
//     padding: 30px 60px;
//     border-radius: 8px;
//     opacity: 0.8;

//     h3 {
//       font-size: 45px;
//       font-weight: 700;
//       color: ${({theme}) => theme.bg};
//     }

//     p {
//       font-size: 18px;
//       color: ${({theme}) => theme.bg};
//     }
//   }

//   .booking-box {
//     background-color: #df1313;
//   }

//   .ticket-box {
//     background-color: #00af1e;
//   }

//   .review-box {
//     background-color: #d0a300;
//     margin-right: 0;
//   }
// `;

// export const NavLinksContainer = styled.ul`
//   padding: 20px 0 0;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;

//   li {
//     font-size: 16px;
//     font-weight: 900;
//     text-transform: uppercase;
//     color: ${({theme}) => theme.blue};
//     cursor: pointer;
//   }

//   .active {
//     color: ${({theme}) => theme.secondPrimary};
//   }
// `;

// export const EditProfileContainer = styled.div`
//   background-color: ${({theme}) => theme.inputClr};
//   border-radius: 4px;
//   padding: 10px 20px;

//   .title {
//     padding: 10px 0 0;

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

//   .input-group {
//     display: flex;
//     margin: 15px 0 0;

//     div:first-child {
//       flex: 0.5;
//       margin-left: 0;
//     }

//     div {
//       flex: 1;
//       margin-left: 20px;
//     }
//   }

//   .grid-2 {
//     display: grid;
//     grid-template-columns: repeat(2, 1fr);
//     grid-column-gap: 20px;
//   }

//   .btn-container {
//     button {
//       font-size: 16px;
//       color: ${({theme}) => theme.bg};
//       padding: 10px 20px;
//       background-color: ${({theme}) => theme.secondary};
//       text-transform: capitalize;
//       border-radius: 4px;
//     }
//   }
// `;

// export const PasswordContainer = styled.div`
//   background-color: ${({theme}) => theme.inputClr};
//   border-radius: 4px;
//   padding: 10px 20px;

//   .title {
//     padding: 10px 0 0;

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

//   form {
//     .exist-password-label {
//       width: 100%;
//       padding: 10px;
//       margin: 10px 0;
//       border: 2px solid ${({theme}) => theme.primary};
//       border-radius: 4px;
//       background-color: #ffc10763;

//       label {
//         font-size: 16px;
//         font-weight: 700;
//         color: ${({theme}) => theme.secondary};
//       }
//     }

//     .input-group {
//       display: flex;
//       flex-direction: column;
//     }

//     .btn-container {
//       button {
//         font-size: 16px;
//         color: ${({theme}) => theme.bg};
//         padding: 10px 20px;
//         background-color: ${({theme}) => theme.secondary};
//         text-transform: capitalize;
//         border-radius: 4px;
//       }
//     }
//   }
// `;

// export const SupportContainer = styled.div`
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

//         button:first-child {
//           margin-right: 10px;
//         }

//         button {
//           font-size: 15px;
//           background-color: ${({theme}) => theme.secondary} !important;
//           border-radius: 4px;
//           padding: 10px;
//           color: #fff;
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

// // export const SupportFormContainer = styled.div`
// //   form {
// //     .input-group:first-child {
// //       margin-top: 20px;
// //     }
// //     .input-group {
// //       display: grid;
// //       grid-template-columns: repeat(2, 1fr);
// //       grid-column-gap: 20px;
// //     }

// //     .text-area-field {
// //       label {
// //         font-size: 16px;
// //         color: ${({theme}) => theme.secondary};
// //         margin: 0 0 5px;
// //       }

// //       textarea {
// //         width: 100%;
// //         border: 1px solid #bbb;
// //         border-radius: 4px;
// //         padding: 10px;
// //         font-size: 16px;
// //         color: ${({theme}) => theme.selectClr};
// //         border: 1px solid #bbb;
// //         resize: none;
// //       }

// //       .error-label {
// //         font-size: 13px;
// //         color: red;
// //       }
// //       .border {
// //         border: 1px solid red;
// //       }
// //       .border-none {
// //         border: 1px solid #bbb;
// //       }
// //       .d-none {
// //         display: none !important;
// //       }
// //     }

// //     .accept-checkbox-field {
// //       margin: 10px 0;
// //       label {
// //         display: flex;
// //         align-items: center;

// //         span {
// //           font-size: 16px;
// //           color: ${({theme}) => theme.secondary};
// //         }

// //         input {
// //           width: 16px;
// //           height: 16px;
// //           margin: -3px 5px 0 0;
// //         }
// //       }

// //       .error-label {
// //         font-size: 13px;
// //         color: red;
// //       }
// //       .d-none {
// //         display: none !important;
// //       }
// //     }

// //     .btn-container {
// //       padding: 10px 0;

// //       button {
// //         font-size: 16px;
// //         color: #fff;
// //         background-color: ${({theme}) => theme.secondary};
// //         border-radius: 4px;
// //         padding: 7px 25px;
// //         text-transform: capitalize;
// //       }
// //     }
// //   }
// // `;

// export const TicketListContainer = styled.div`
//   padding: 20px;
//   /* .input-group {
//     display: grid;
//     grid-template-columns: repeat(2, 1fr);
//     grid-column-gap: 30px;
//   } */

//   .single-ticket-list {
//     border-bottom: 1px solid ${({theme}) => theme.grey};
//     margin-bottom: 20px;
//     padding-bottom: 15px;

//     .wrapper-list {
//       display: flex;
//       align-items: center;

//       .col:last-child {
//         align-items: flex-end;
//       }

//       .col {
//         flex: 1;
//         display: flex;
//         flex-direction: column;
//         .row {
//           display: flex;
//           align-items: center;

//           h3 {
//             font-size: 15px;
//             font-weight: 700;
//             color: ${({theme}) => theme.secondary};
//             margin-right: 5px;
//           }
//           h4 {
//             font-size: 14px;
//             font-weight: 400;
//           }
//         }

//         .status {
//           flex: 1;
//           display: flex;
//           align-items: center;
//           justify-content: flex-end;

//           h3 {
//             font-size: 15px;
//             font-weight: 400;
//             text-transform: capitalize;
//           }

//           h4 {
//             font-size: 16px;
//             font-weight: 800;
//             text-transform: capitalize;
//             color: ${({theme}) => theme.secondary};
//             padding: 5px;
//           }
//         }

//         .btn-container {
//           button {
//             text-transform: capitalize;
//             background-color: ${({theme}) => theme.secondPrimary};
//             color: #fff;
//             border-radius: 4px;
//             padding: 3px 15px;
//           }
//         }
//       }
//     }
//   }
// `;

// export const ReviewsContainer = styled.div`
//   background-color: ${({theme}) => theme.inputClr};
//   border-radius: 4px;
//   padding: 10px 20px;

//   .title {
//     padding: 10px 0 0;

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

//   .single-review-list {
//     padding: 15px;
//     margin-top: 10px;
//     background-color: #fff;
//     border-radius: 10px;
//     box-shadow: rgb(9 30 66 / 25%) 0px 4px 8px -2px,
//       rgb(9 30 66 / 8%) 0px 0px 0px 1px;

//     .flex {
//       display: flex;
//       align-items: center;

//       .col {
//         flex: 1;
//         display: flex;
//         justify-content: flex-start;

//         h3 {
//           font-size: 18px;
//           font-weight: 700;
//           text-transform: capitalize;
//           color: ${({theme}) => theme.secondary};
//         }
//       }
//     }

//     .comments {
//       margin: 10px 0;
//       p {
//         font-size: 13px;
//         color: ${({theme}) => theme.selectClr};
//       }
//     }

//     .publish-content {
//       display: flex;
//       align-items: center;

//       h3 {
//         font-size: 16px;
//         font-weight: 700;
//         text-transform: capitalize;
//         color: ${({theme}) => theme.secondPrimary};
//         margin-right: 10px;
//       }

//       p {
//         font-size: 14px;
//         color: ${({theme}) => theme.selectClr};
//       }
//     }
//   }
// `;
