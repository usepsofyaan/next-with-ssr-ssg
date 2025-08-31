export default function BlogDetail({ post }) {
  return (
    <div style={{ padding: 20 }}>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
}

// Ambil data saat build time
export async function getStaticProps({ params }) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`);
  const post = await res.json();

  return {
    props: { post },
  };
}

// Tentukan halaman blog yang akan di-generate
export async function getStaticPaths() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  const posts = await res.json();

  const paths = posts.map((post) => ({
    params: { id: post.id.toString() },
  }));

  return { paths, fallback: false };
}
