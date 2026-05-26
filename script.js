
const ctx = document.getElementById('priceChart');

new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    datasets: [{
      label: 'Diamond Price',
      data: [300,350,400,420,390,500,550],
      tension: 0.4
    }]
  },
  options: {
    responsive: true
  }
});

const search = document.getElementById('search');

search.addEventListener('keyup', () => {
  const filter = search.value.toLowerCase();
  const rows = document.querySelectorAll('#shopTable tr');

  rows.forEach((row, index) => {
    if(index === 0) return;

    const text = row.innerText.toLowerCase();
    row.style.display = text.includes(filter) ? '' : 'none';
  });
});
