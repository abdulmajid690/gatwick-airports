export async function getServerSideProps({ query }) {
  return {
    redirect: {
      permanent: false,
      destination: `/error?${new URLSearchParams(query)}`,
    },
  };

  return {
    props: {},
  };
}

export default function Details() {
  return <h1>Redirecting</h1>;
}
