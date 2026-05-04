const apiURL = 'travel_recommendation_api.json';

async function fetchData() {
  const res = await fetch(apiURL);
  const data = await res.json();
  console.log(data);
  return data;
}

async function search() {
  const input = document.getElementById('searchInput').value.toLowerCase();
  const data = await fetchData();
  let results = [];

  if (input.includes('beach')) results = data.beaches;
  else if (input.includes('temple')) results = data.temples;
  else if (input.includes('country')) results = data.countries;

  display(results);
}

function display(results) {
  const container = document.getElementById('results');
  container.innerHTML = '';

  results.forEach(item => {
    container.innerHTML += `
      <div class="card">
        <img src="${item.imageUrl}" />
        <div class="card-content">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </div>
      </div>
    `;
  });
}

function clearResults() {
  document.getElementById('results').innerHTML = '';
}