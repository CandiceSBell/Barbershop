// Dom Elements
const calendarGrid = document.getElementById("calendarGrid");
const calendarMonthLabel = document.getElementById("calendarMonthLabel");
const prevMonthBtn = document.getElementById("prevMonthBtn");
const nextMonthBtn = document.getElementById("nextMonthBtn");
const selectedDateText = document.getElementById("selectedDateText");
const timeSlots = document.getElementById("timesSlots");
const bookingForm = document.getElementById("bookingForm");
const customerName = document.getElementById("customerName");
const customerService = document.getElementById("customerService");
const selectedTimeInput = document.getElementById("selectedTimeInput");
const bookingMessage = document.getElementById("bookingMessage");


// Today's Date
const today = new Date();

let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let selectedDate = null;
let selectedTime = "";

// Appointment Time Data
// Weekday Time Array
const weekdaySlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

// Saturday Time Array
const saturdaySlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
];

// Booked Appointments
const bookedAppointments = {
  "2026-03-28": ["10:00 AM", "2:00 PM"],
  "2026-03-28": [],
};

//Helper Functions
// Month Name Function
const getMonthName = (monthIndex) => {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return monthNames[monthIndex];
};

// Date Key Function
const formatDateKey = (year, month, day) => {
  const safeMonth = String(month + 1).padStart(2, "0");
  const safeDay = String(day).padStart(2, "0");

  return `${year}-${safeMonth}-${safeDay}`;
};

// Readable Date Function
const formatReadableDate = (year, month, day) => {
  const date = new Date(year, month, day);

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

// Past Date Function
const isPastDate = (year, month, day) => {
  const compareDate = new Date(year, month, day);
  compareDate.setHours(0, 0, 0, 0);

  const todayOnly = new Date();
  todayOnly.setHours(0, 0, 0, 0);
  if (compareDate < todayOnly) {
    return true;
  } else {
    return false;
  }
};

// Closed Function
const isCloseDay = (year, month, day) => {
  const date = new Date(year, month, day);
  const weekday = date.getDay();

  if (weekday === 0) {
    return true;
  } else {
    return false;
  }
};

// Get Slots Function
const getSlotsForDate = (year, month, day) => {
  const date = new Date(year, month, day);
  const weekday = date.getDay();

  if (weekday === 6) {
    return saturdaySlots;
  } else if (weekday === 0) {
    return [];
  } else {
    return weekdaySlots;
  }
};

// Build the Calendar
const renderCalendar = () => {
  if (!calendarGrid || !calendarMonthLabel) {
    return;
  }
// Display the Month and Year
  calendarMonthLabel.textContent = `${getMonthName(currentMonth)} ${currentYear}`;

// Clear the old Calendar
  calendarGrid.innerHTML = "";

// First Day of the Month
const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

// Find the Number of Days in the Month
const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

// Empty Cells Loop
for (let i = 0; i < firstDayOfMonth; i++) {
  const emptyCell = document.createElement("div");
  emptyCell.className = "calendar-empty";
  calendarGrid.appendChild(emptyCell);
};

// Day Loop
for (let day = 1; day <= daysInMonth; day++) {
  const dayButton = document.createElement("button");

  dayButton.textContent = day;
  dayButton.className = "calendar-day";
 
  const dateKey = formatDateKey(currentYear, currentMonth, day);

//Create a button for each day of the month
if (
  day === today.getDate() &&
  currentMonth === today.getMonth() &&
  currentYear === today.getFullYear()
) {
  dayButton.classList.add("today");
}

if(isPastDate(currentYear, currentMonth,day) || isClosedDay(currentYear,currentMonth,day)){
  dayButton.classList.add("disabled");
};

// Check for Selected Date
if (
  selectedDate &&
  selectedDate.year === currentYear &&
  selectedDate.month === currentMonth &&
  selectedDate.day === day
) {
  dayButton.classList.add("selected");
};

//Add a Day Button Click
  dayButton.addEventListener("click", () => {
    if (isPastDate(currentYear, currentMonth, day)) 
      return;
    if (isCloseDay(currentYear, currentMonth, day))
      return;

    selectedDate = {
      year: currentYear,
      month: currentMonth,
      day: day,
      key: dateKey,
    };

    // 68: Clear prev selected time
    selectedTime = "";
    selectedTimeInput.value = "";

    //69: Display the Readable Date
    selectedDateText.textContent = formatReadableDate(
      currentYear,
      currentMonth,
      day,
    );

    // 70: Render Updated Calendar
    renderCalendar();

    // 71: Display Time Slots
    renderTimeSlots();

    // 72: Clear Old Booking Message
    bookingMessage.textContent = "";
    bookingMessage.className = "booking-message";
    });

    // 73: Add the Day Button to Calendar
    calendarGrid.append(dayButton);
  };
};

// 74: START THE renderTimeSlots FUNCTION
const renderTimeSlots = () => {
    if(!timeSlots) return;
 
    timeSlots.innerHTML = "";
 
    if(!selectedDate){
        timeSlots.innerHTML = `<p class "selected-data-text"> Choose a date first.</p> `;
        return;
    };
 
    const slots = getSlotsForDate(selectedDate.year,selectedDate.month,selectedDate.day);
 
    const bookedForDay = bookedAppointments[selectedDate.key] || [];
 
    if(slots.length === 0){
        timeSlots.innerHTML = `<p class="selected-date-text"> No appointments available for this date.</p>`;
    };

// 84: LOOP THROUGH THE TIME SLOTS
    for(let i = 0; i < slots.length; i++){
        const slot = slots[i];
 
        const slotBtn = document.createElement("button");
        slotBtn.type = "button";
        slotBtn.textContent = slot;
        slotBtn.className = "time-slot-btn";
 
        //disable any slots already booked
 
        if(bookedForDay.includes(slot)){
            slotBtn.classList.add("disabled");
            slotBtn.disabled = true;
            slotBtn.textContent = `${slot} - Booked`;
        };
 
        if(selectedTime === slot){
            slotBtn.classList.add("selected");
        };
 
        slotBtn.addEventListener("click", () => {
            selectedTime = slot;
            selectedTimeInput.value = slot;
            renderTimeSlots();
        });
 
        timeSlots.appendChild(slotBtn);
    }
};

// PART 7: ADD MONTH NAVIGATION
// 99: CHECK FOR THE PREVIOUS BUTTON
if(prevMonthBtn) {
  prevMonthBtn.addEventListener("click", () => {
    currentMonth--;

    if(currentMonth < 0) {
      currentMonth = 11;
      currentYear--
    };
    renderCalendar();
  });
};

// 104: CHECK FOR THE NEXT BUTTON
if(nextMonthBtn) {
    nextMonthBtn.addEventListener("click", () => {
      currentMonth++;

      if(currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      };

      renderCalendar ();
  });
};

// PART 8: HANDLE THE BOOKING FORM
// 109: CHECK FOR THE BOOKING FORM
if(bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameValue = customerName.value.trim();
    const serviceValue = customerService.value;
    const timeValue = selectedTimeInput.value;

    if(nameValue === "" || serviceValue === "" || !selectedDate || timeValue === "") {
      bookingMessage.textContent = "Please choose a date, time, name, and service.";
      bookingMessage.className = "book-message error";
      return;
    };

    if(!bookedAppointments[selectedDate.key]) {
      bookedAppointments[selectedDate.key] = [];
    };

    if(bookedAppointments[selectedDate.key].includes(timeValue)){
        bookingMessage.textContent = "The time was just taken.  Please choose another.";
        bookingMessage.className = "booking-message error";
        renderTimeSlots();
        return;
    };

    // 125: SAVE THE NEW APPOINTMENT
    bookedAppointments[selectedDate.key].push(timeValue);

           bookingMessage.textContent = `${nameValue}, your ${serviceValue} appointment is booked for ${formatReadableDate(
            selectedDate.year,
            selectedDate.month,
            selectedDate.day
        )} at ${timeValue}`;

        bookingMessage.className = "booking-message success";

        bookingForm.reset();
        selectedTime = "";
        selectedTimeInput.value = "";
    });
};

renderCalendar();
renderTimeSlots();