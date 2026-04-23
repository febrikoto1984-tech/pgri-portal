async function test() {
  try {
    const res = await fetch('http://localhost:3000/api/news', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 'testnews123', title: 'Test News', date: '2026-04-23', category: 'Pendidikan', image: 'http://image', content: 'test content' })
    });
    const data = await res.json();
    console.log("POST res:", data);
  } catch (err) {
    console.error(err);
  }
}
test();