function searchRecommendation() {
    const input = document.getElementById('searchInput').value.trim().toLowerCase();
    const resultDiv = document.getElementById('results');
  
    fetch('travel_recommendation_api.json')
      .then(response => response.json())
      .then(data => {
        let places = [];
  
        if (input === 'beach' || input === 'beaches') {
          places = data.beaches;
        } else if (input === 'temple' || input === 'temples') {
          places = data.temples;
        } else if (input === 'country' || input === 'countries') {
          places = data.countries.flatMap(country => country.cities);
        }
  
        resultDiv.innerHTML = '';
        document.body.classList.add('searching');
  
        if (places.length === 0) {
          resultDiv.innerHTML = '<p class="message">No results found.</p>';
          return;
        }
  
        places.forEach(place => {
          resultDiv.innerHTML += `
            <div class="card">
              <img src="${place.imageUrl}" alt="${place.name}">
              <h3>${place.name}</h3>
              <p>${place.description}</p>
            </div>`;
        });
      })
      .catch(error => {
        console.error('Error:', error);
        resultDiv.innerHTML = 'An error occurred while fetching data.';
      });
  }
  
  document.getElementById('btnSearch').addEventListener('click', searchRecommendation);

  function clearResults() {
    document.getElementById('searchInput').value = '';
    document.getElementById('results').innerHTML = '';
    document.body.classList.remove('searching');
  }
  
  document.getElementById('btnClear').addEventListener('click', clearResults);

  const timeZones = {
    'Sydney': 'Australia/Sydney',
    'Tokyo': 'Asia/Tokyo',
    'Rio de Janeiro': 'America/Sao_Paulo'
  };
  
  function showTime() {
    const clock = document.getElementById('clock');
  
    clock.innerHTML = Object.entries(timeZones).map(([city, timeZone]) => {
      const time = new Date().toLocaleTimeString('en-US', {
        timeZone, hour12: true, hour: 'numeric', minute: '2-digit', second: '2-digit'
      });
      return `<p><strong>${city}:</strong> ${time}</p>`;
    }).join('');
  }
  
  showTime();
  setInterval(showTime, 1000);