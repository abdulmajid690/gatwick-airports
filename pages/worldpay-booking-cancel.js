export async function getServerSideProps({query, req, res}) {
  return {
    redirect: {
      permanent: false,
      destination: `/error?${new URLSearchParams(query)}`,
    },
  };
}

export default function Details() {
  return <h1>Redirecting</h1>;
}
