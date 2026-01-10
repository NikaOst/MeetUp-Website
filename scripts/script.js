const gridContainer = document.querySelector('#gridNearEvents');
const upcomingEvents = document.querySelector('#griduncomingEvents');
const categoriesList = document.querySelector('.categoriesList');
const citiesList = document.querySelector('.citiesList');

const map = tt.map({
  key: 'D4GyhhA9Yd9mUz8G1lpJf0qWQUmBIsje',
  container: 'map',
  center: [-74.006, 40.7128],
  zoom: 12,
});

const eventsStore = [
  {
    title: 'INFJ Personality Type - Coffee Shop Meet & Greet',
    description: 'Being an INFJ',
    date: new Date(2026, 2, 23, 15),

    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D%201037w',
    type: 'offline',
    attendees: 99,
    category: 'Hobbies and Passions',
    distance: 50,
  },
  {
    title: 'NYC AI Users - AI Tech Talks, Demo & Social: RAG Search and Customer Experience',
    description: 'New York AI Users',
    date: new Date(2026, 2, 23, 11, 30),
    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D%201037w',
    type: 'offline',
    attendees: 43,
    category: 'Technology',
    distance: 25,
  },
  {
    title: 'Book 40+ Appointments Per Month Using AI and Automation',
    description: 'New Jersey Business Network',
    date: new Date(2026, 2, 16, 14),

    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D%201037w',
    type: 'online',
    category: 'Technology',
    distance: 10,
  },
  {
    title: 'Dump writing group weekly meetup',
    description: 'Dump writing group',
    date: new Date(2026, 2, 13, 11),

    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D%201037w',
    type: 'online',

    attendees: 77,
    category: 'Business',
    distance: 100,
  },
  {
    title: 'Over 40s, 50s, & 60s Senior Singles Chat, Meet & Dating Community',
    description: 'Over 40s, 50s, 60s Singles Chat, Meet & Dating Community',
    date: new Date(2026, 2, 14, 11),

    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D%201037w',
    attendees: 140,
    category: 'Social Activities',
    distance: 74,
  },
  {
    title: 'All Nations - Manhattan Missions Church Bible Study',
    description: 'Manhattan Bible Study Meetup Group',
    date: new Date(2026, 2, 14, 11),

    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D%201037w',
    type: 'offline',
    category: 'Health and Wellbeing',
    distance: 15,
  },
];

const categoriesStore = [
  { name: 'Travel and Outdoor', icon: '../assets/icons/travel_and_outdoor.svg.svg' },
  { name: 'Social Activities', icon: '../assets/icons/social_activities.svg' },
  { name: 'Hobbies and Passions', icon: '../assets/icons/hobbies_and_passions.svg' },
  { name: 'Sports and Fitness', icon: '../assets/icons/sports_and_fitness.svg' },
  { name: 'Health and Wellbeing', icon: '../assets/icons/health_and_wellness.svg' },
  { name: 'Technology', icon: '../assets/icons/technology.svg' },
  { name: 'Art and Culture', icon: '../assets/icons/art_and_culture.svg' },
  { name: 'Games', icon: '../assets/icons/games.svg' },
];
const distance = [];

const typesStore = ['offline', 'online'];

const cities = [
  { name: 'New York', image: '../assets/images/new_york.png' },
  { name: 'San Francisco', image: '../assets/images/san_francisco.png' },
  { name: 'Chicago', image: '../assets/images/chicago.png' },
  { name: 'Nashville', image: '../assets/images/nashville.png' },
  { name: 'Miami', image: '../assets/images/miami.png' },
];

function formatDate(date) {
  const weekday = date
    .toLocaleDateString('en-US', { weekday: 'short', timeZone: 'America/Los_Angeles' })
    .toUpperCase();
  const month = date
    .toLocaleDateString('en-US', { month: 'short', timeZone: 'America/Los_Angeles' })
    .toUpperCase();
  const day = date.getDate();
  const time = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'America/Los_Angeles',
  });
  return `${weekday}, ${month} ${day} · ${time} PDT`;
}

function renderEvents(event, parentContainer) {
  const div = document.createElement('div');
  div.innerHTML = `
      <img src="../assets/images/Link.png" alt="eventPic" />
    <h3 class="eventTitle">${event.title}</h3>
    <span>${event.category} (${event.distance} km)</span>
    <div>
      <i class="fa-regular fa-calendar"></i>
      <span>${formatDate(event.date)}</span>
    </div>
    <div class="eventStatus">
      <div>
        <i class="fa-regular fa-circle-check"></i> <span> ${event.attendees} going</span>
      </div>
      <div>
        <i class="fa-solid fa-ticket"></i>
        <span> Free</span>
      </div>
    </div>
      `;
  parentContainer.append(div);
}

function renderCitiesList() {
  cities.forEach((city) => {
    const div = document.createElement('div');
    div.innerHTML = `
      <img src="${city.image}" alt="eventPic" />
    <p>${city.name}</p>`;
    citiesList.append(div);
  });
}

function renderCategories(categories) {
  categoriesStore.forEach((category) => {
    const div = document.createElement('div');
    div.innerHTML = `
      <img src="${category.icon}" alt="categoryPic" />
    <p>${category.name}</p>
      `;
    categoriesList.append(div);
  });
}

function renderEventsNearby() {
  eventsStore.forEach((event) => {
    renderEvents(event, gridContainer);
  });
}

function renderUpcomingEvents() {
  const events = eventsStore.slice(0, 4);
  events.forEach((event) => {
    renderEvents(event, upcomingEvents);
  });
}

window.addEventListener('load', () => {
  renderEventsNearby();
  renderUpcomingEvents();
  renderCategories();
  renderCitiesList();
});

// <option value="">Any date</option>
//                 <option value="today">Today</option>
//                 <option value="week">This week</option>
//                 <option value="month">This month</option>

//  <div class="eventByFilter">
//               <img src="../assets/images/second_article.png" alt="" />
//               <div class="eventByFilterText">
//                 <span class="eventByFilterDate">Wed, Mar 13 · 11:30 PM UTC</span>
//                 <span class="eventByFilterTitle"
//                   >All Nations - Manhattan Missions Church Bible Study</span
//                 >
//                 <span class="eventByFilterCategoryDistance">Hobbies and Passions (5 km)</span>
//               </div>
//             </div>
