async function test() {
  const res = await fetch('http://localhost:3000/api/news');
  const data = await res.json();
  console.log("News length:", data.length);
  console.log("News data:", data);
}
test();