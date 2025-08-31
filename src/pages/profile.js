export default function Profile({ user }) {
  return (
    <div style={{ padding: 20 }}>
      <h1>Halo, {user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Kota: {user.address.city}</p>
    </div>
  );
}

// Ambil data setiap kali request
export async function getServerSideProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/2");
  const user = await res.json();

  return {
    props: { user },
  };
}
