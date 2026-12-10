
const API = "/api";

// Load halls from MySQL
async function displayHalls() {
    const response = await fetch(`${API}/halls`);
    const halls = await response.json();

    const container = document.getElementById("hallContainer");
    const select = document.getElementById("hall");

    container.innerHTML = "";
    select.innerHTML = '<option value="">Choose a hall</option>';

    halls.forEach(hall => {
        container.innerHTML += `
            <div class="hall-card">
                <h3>${escapeHTML(hall.hall_name)}</h3>
                <p>Capacity: ${hall.capacity}</p>
                <p>Price: ₹${hall.price}</p>
                <p>Facilities: ${escapeHTML(hall.facilities)}</p>
                <button class="btn"
                    onclick="selectHall(${hall.hall_id})">
                    Book Now
                </button>
            </div>`;

        select.innerHTML += `
            <option value="${hall.hall_id}">
                ${escapeHTML(hall.hall_name)}
            </option>`;
    });

    document.getElementById("totalHalls").innerText = halls.length;
}

// Select hall
function selectHall(id) {
    document.getElementById("hall").value = id;
    document.getElementById("booking").scrollIntoView();
}

// Submit booking
document.getElementById("bookingForm")
.addEventListener("submit", async function(e) {

    e.preventDefault();

    const data = {
        customer: document.getElementById("customer").value.trim(),
        phone: document.getElementById("phone").value,
        hall_id: document.getElementById("hall").value,
        event: document.getElementById("event").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value
    };

    try {
        const response = await fetch(`${API}/bookings`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.error);
            return;
        }

        alert(result.message);
        this.reset();

        await displayBookings();

    } catch (error) {
        alert("Unable to connect to server.");
    }
});

// Load bookings
async function displayBookings() {

    const response = await fetch(`${API}/bookings`);
    const bookings = await response.json();

    const list = document.getElementById("bookingList");

    list.innerHTML = "";

    bookings.forEach(b => {
        list.innerHTML += `
            <tr>
                <td>${escapeHTML(b.customer_name)}</td>
                <td>${escapeHTML(b.phone)}</td>
                <td>${escapeHTML(b.hall_name)}</td>
                <td>${escapeHTML(b.event_type)}</td>
                <td>${b.booking_date}</td>
                <td>${escapeHTML(b.time_slot)}</td>
                <td>
                    <button class="cancel-btn"
                        onclick="cancelBooking(${b.booking_id})">
                        Cancel
                    </button>
                </td>
            </tr>`;
    });

    if (bookings.length === 0) {
        list.innerHTML =
            '<tr><td colspan="7">No bookings available</td></tr>';
    }

    document.getElementById("totalBookings").innerText =
        bookings.length;

    const today = new Date().toLocaleDateString("en-CA");

    document.getElementById("upcomingBookings").innerText =
        bookings.filter(b => b.booking_date >= today).length;
}

// Cancel booking
async function cancelBooking(id) {

    if (!confirm("Do you want to cancel this booking?")) {
        return;
    }

    const response = await fetch(`${API}/bookings/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    if (response.ok) {
        alert(result.message);
        displayBookings();
    } else {
        alert(result.error);
    }
}

// Escape HTML content
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

// Set minimum booking date
document.getElementById("date").min =
    new Date().toLocaleDateString("en-CA");

// Initial loading
displayHalls();
displayBookings();
