const yearSelect = document.getElementById('year-select');

const startYear = 1905;
const endYear = 2025;

for (let year = endYear; year >= startYear; year--) {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearSelect.appendChild(option);
}