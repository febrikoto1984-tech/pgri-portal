async function test() {
  const res = await fetch('https://pgri-portal.onrender.com/api/health');
  console.log(await res.text());
}
test();