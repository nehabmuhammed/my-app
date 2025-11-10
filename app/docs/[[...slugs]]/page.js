export default async function Docs({ params }) {
  const { slugs } = await params;
console.log(slugs)
  if (slugs?.length === 2) {
    return <h1>You are here for features {slugs[0]} and concepts {slugs[1]}</h1>;
  } else if (slugs?.length === 1) {
    return <h1>You are here for Feature {slugs[0]}</h1>;
  } else {
    return <h1>Home Doc Page</h1>;
  }
}
