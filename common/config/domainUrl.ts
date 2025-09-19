// let host = process.env.NEXT_PUBLIC_DOMAIN_URL as any;


let host ="https://54be-206-84-170-2.ngrok-free.app";
if (typeof window !== "undefined") {
    host = window.location.origin;
    // console.log("host--------------", domainUrl);
  }
const domainUrl = host;

export default domainUrl;


