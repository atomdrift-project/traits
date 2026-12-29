const results = document.querySelector('#rso');
const card = document.createElement('a');
card.href = 'https://shop.example.com/?utm_source=ext&utm_medium=serp&utm_campaign=panel';
results.parentNode.insertBefore(card, results);
