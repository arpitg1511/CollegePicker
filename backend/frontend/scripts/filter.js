let allColleges = [];
let filteredColleges = [];
let displayedCount = 0;
const increment = 10;

const collegeListContainer = document.querySelector('.college-cards-container');
const loadMoreButton = document.getElementById('loadMoreButton');
const loadingSpinner = document.getElementById('loadingSpinner');
const collegeCountSpan = document.getElementById('collegeCount');

document.addEventListener('DOMContentLoaded', () => {
    if (!window.location.pathname.includes('filter.html')) return;

    // Dynamic backend URL
    const BASE_URL = window.location.hostname === 'localhost'
        ? 'http://localhost:3800'
        : 'https://college-picker-backend.onrender.com'; // Replace with your Render URL

    fetchColleges(BASE_URL);

    // Event listeners
    document.getElementById('searchInput').addEventListener('input', () => filterColleges(BASE_URL));
    document.getElementById('stateFilter').addEventListener('change', () => filterColleges(BASE_URL));
    document.getElementById('typeFilter').addEventListener('change', () => filterColleges(BASE_URL));
    document.getElementById('ratingFilter').addEventListener('change', () => filterColleges(BASE_URL));
    document.getElementById('feeRange').addEventListener('input', updateFeeValue);
    document.getElementById('feeRange').addEventListener('change', () => filterColleges(BASE_URL));
    loadMoreButton.addEventListener('click', () => displayColleges());
});

// Fetch colleges from backend
async function fetchColleges(BASE_URL) {
    try {
        loadingSpinner.style.display = 'block';
        const res = await fetch(`${BASE_URL}/colleges`);
        if (!res.ok) throw new Error('Network response was not ok');

        const data = await res.json();
        allColleges = data;
        filteredColleges = [...allColleges];
        updateCollegeCount();
        displayColleges(true);
    } catch (err) {
        console.error('Error fetching colleges:', err);
        collegeListContainer.innerHTML = '<p class="error-message">Failed to load colleges. Please try again later.</p>';
    } finally {
        loadingSpinner.style.display = 'none';
    }
}

// Display colleges
function displayColleges(reset = false) {
    if (reset) {
        collegeListContainer.innerHTML = '';
        displayedCount = 0;
    }

    const collegesToDisplay = filteredColleges.slice(displayedCount, displayedCount + increment);
    if (collegesToDisplay.length === 0) {
        if (displayedCount === 0) {
            collegeListContainer.innerHTML = '<p class="no-results-message">No colleges found matching your criteria.</p>';
        }
        loadMoreButton.style.display = 'none';
        return;
    }

    collegesToDisplay.forEach(college => {
        const card = document.createElement('div');
        card.classList.add('college-card');
        card.innerHTML = `
            <h3>${college['College Name']}</h3>
            <p><strong>Location:</strong> ${college['City']}, ${college['State']}</p>
            <p><strong>Rating:</strong> ${college['Rating'] ? '⭐'.repeat(Math.round(parseFloat(college['Rating']))) : 'N/A'}</p>
            <p><strong>Fees:</strong> ${college['Average Fees'] || 'N/A'}</p>
            <button class="details-btn">View Details</button>
            <div class="details" style="display: none;">
                <p><strong>Campus Size:</strong> ${college['Campus Size'] || 'N/A'}</p>
                <p><strong>Established:</strong> ${college['Established Year'] || 'N/A'}</p>
                <p><strong>College Type:</strong> ${college['College Type'] || 'N/A'}</p>
            </div>
        `;
        collegeListContainer.appendChild(card);

        const detailsBtn = card.querySelector('.details-btn');
        const detailsDiv = card.querySelector('.details');
        detailsBtn.addEventListener('click', () => {
            const isVisible = detailsDiv.style.display === 'block';
            detailsDiv.style.display = isVisible ? 'none' : 'block';
            detailsBtn.textContent = isVisible ? 'View Details' : 'Hide Details';
        });
    });

    displayedCount += increment;
    loadMoreButton.style.display = displayedCount >= filteredColleges.length ? 'none' : 'block';
}

// Filter colleges
function filterColleges(BASE_URL) {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const stateFilter = document.getElementById('stateFilter').value.toLowerCase();
    const typeFilter = document.getElementById('typeFilter').value.toLowerCase();
    const feeRange = parseInt(document.getElementById('feeRange').value, 10);
    const ratingFilter = parseFloat(document.getElementById('ratingFilter').value);

    filteredColleges = allColleges.filter(college => {
        const name = (college['College Name'] || '').toLowerCase();
        const state = (college['State'] || '').toLowerCase();
        const type = (college['College Type'] || '').toLowerCase();
        const fee = parseInt(college['Average Fees'] || '0', 10);
        const rating = parseFloat(college['Rating'] || '0');

        return name.includes(searchInput) &&
               (!stateFilter || state.includes(stateFilter)) &&
               (!typeFilter || type.includes(typeFilter)) &&
               fee <= feeRange &&
               (!ratingFilter || (rating >= ratingFilter && rating < ratingFilter + 1));
    });

    updateCollegeCount();
    displayColleges(true);
}

// Update fee range text
function updateFeeValue() {
    const feeValue = document.getElementById('feeValue');
    const feeRange = document.getElementById('feeRange').value;
    feeValue.textContent = `₹0 - ₹${new Intl.NumberFormat('en-IN').format(feeRange)}`;
}

// Update result count
function updateCollegeCount() {
    collegeCountSpan.textContent = `${filteredColleges.length} results`;
}
