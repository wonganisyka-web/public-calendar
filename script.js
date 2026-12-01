
// PUBLIC CALENDAR JAVASCRIPT

const monthYear = document.getElementById("monthYear");
const calendarDays = document.getElementById("calendarDays");
const eventsList = document.getElementById("eventsList");

let currentDate = new Date();
let selectedDate = new Date();

// Example public events.
// You can change these dates and event names.
const events = [
    {
        date: "2026-12-05",
        title: "Community Meeting",
        description: "An important community gathering."
    },
    {
        date: "2026-12-15",
        title: "Important Announcement",
        description: "A public announcement for everyone."
    },
    {
        date: "2026-12-20",
        title: "Special Event",
        description: "Join us for this special occasion."
    }
];

function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    monthYear.textContent = currentDate.toLocaleDateString(
        "en-US",
        { month: "long", year: "numeric" }
    );

    calendarDays.innerHTML = "";

    // Empty spaces before the first day
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.className = "day empty";
        calendarDays.appendChild(empty);
    }

    // Create calendar dates
    for (let day = 1; day <= totalDays; day++) {
        const date = new Date(year, month, day);
        const key = dateKey(date);

        const cell = document.createElement("div");
        cell.className = "day";

        const number = document.createElement("span");
        number.className = "day-number";
        number.textContent = day;

        cell.appendChild(number);

        // Highlight today's date
        if (key === dateKey(new Date())) {
            cell.classList.add("today");
        }

        // Highlight selected date
        if (key === dateKey(selectedDate)) {
            cell.classList.add("selected");
        }

        // Show event indicator
        if (events.some(event => event.date === key)) {
            const dot = document.createElement("span");
            dot.className = "event-dot";
            cell.appendChild(dot);
        }

        // Select a date
        cell.addEventListener("click", () => {
            selectedDate = date;
            renderCalendar();
            renderEvents();
        });

        calendarDays.appendChild(cell);
    }

    renderEvents();
}

function renderEvents() {
    const selectedKey = dateKey(selectedDate);

    const selectedEvents = events.filter(
        event => event.date === selectedKey
    );

    eventsList.innerHTML = "";

    if (selectedEvents.length === 0) {
        eventsList.innerHTML =
            '<p class="no-events">No events scheduled for this date.</p>';
        return;
    }

    selectedEvents.forEach(event => {
        const item = document.createElement("div");
        item.className = "event-item";

        const title = document.createElement("h3");
        title.textContent = event.title;

        const description = document.createElement("p");
        description.textContent = event.description;

        const date = document.createElement("p");
        date.textContent = new Date(
            event.date + "T00:00:00"
        ).toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        item.appendChild(title);
        item.appendChild(description);
        item.appendChild(date);

        eventsList.appendChild(item);
    });
}

// Previous month
document.getElementById("prevMonth").addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

// Next month
document.getElementById("nextMonth").addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// Return to current month and date
document.getElementById("todayBtn").addEventListener("click", () => {
    currentDate = new Date();
    selectedDate = new Date();
    renderCalendar();
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Start calendar
renderCalendar();
