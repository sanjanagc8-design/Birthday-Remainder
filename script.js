// 1. Select elements
const form = document.getElementById('birthday-form');
const nameInput = document.getElementById('name');
const dateInput = document.getElementById('date');
const list = document.getElementById('birthday-list');

// 2. Load saved birthdays from localStorage when the page opens
document.addEventListener('DOMContentLoaded', displayBirthdays);

// 3. Save new birthday when form is submitted
form.addEventListener('submit', function(event) {
  event.preventDefault();

  const name = nameInput.value;
  const date = dateInput.value;

  const birthday = { name: name, date: date };

  // Save to localStorage
  saveBirthdayToStorage(birthday);

  // Add to page
  addBirthdayToList(birthday);

  // Clear input fields
  nameInput.value = '';
  dateInput.value = '';
});

// Helper Function: Add birthday item to the HTML list
function addBirthdayToList(birthday) {
  const listItem = document.createElement('li');
  listItem.textContent = `${birthday.name} - ${birthday.date}`;

  listItem.style.padding = "8px";
  listItem.style.margin = "5px 0";
  listItem.style.backgroundColor = "#e9ecef";
  listItem.style.borderRadius = "4px";

  list.appendChild(listItem);
}

// Helper Function: Save to browser storage
function saveBirthdayToStorage(birthday) {
  let birthdays = getBirthdaysFromStorage();
  birthdays.push(birthday);
  localStorage.setItem('birthdays', JSON.stringify(birthdays));
}

// Helper Function: Get birthdays array from browser storage
function getBirthdaysFromStorage() {
  let birthdays;
  if (localStorage.getItem('birthdays') === null) {
    birthdays = [];
  } else {
    birthdays = JSON.parse(localStorage.getItem('birthdays'));
  }
  return birthdays;
}

// Helper Function: Display all saved birthdays on load
function displayBirthdays() {
  let birthdays = getBirthdaysFromStorage();
  birthdays.forEach(function(birthday) {
    addBirthdayToList(birthday);
  });
}