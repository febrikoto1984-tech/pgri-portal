async function test() {
  const res = await fetch('https://pgri-portal.onrender.com/api/news');
  const data = await res.json();
  console.log("Online News length:", data.length);
}
test();