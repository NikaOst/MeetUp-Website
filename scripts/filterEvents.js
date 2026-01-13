const filters = [
  {
    type: 'day',
    options: [
      'Any date',
      new Date(2024, 2, 13, 11),
      new Date(2024, 2, 14, 11),
      new Date(2024, 2, 14, 20),
      new Date(2024, 2, 16, 14),
      new Date(2024, 2, 16, 14),
      new Date(2024, 2, 23, 11, 30),
      new Date(2024, 2, 23, 14),
      new Date(2024, 2, 28, 20),
      new Date(2024, 2, 30, 14),
      new Date(2024, 3, 11, 20),
      new Date(2024, 3, 25, 20),
    ],
  },
  { type: 'type', options: ['Any type', 'offline', 'online'] },
  { type: 'distance', options: ['Any distance', 25, 50, 75, 100] },
  {
    type: 'category',
    options: [
      'Any category',
      'Health and Wellbeing',
      'Social Activities',
      'Business',
      'Technology',
      'Travel and Outdoor',
      'Hobbies and Passions',
      'Sports and Fitness',
      'Art and Culture',
      'Games',
    ],
  },
];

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

const typeFilter = document.querySelector('.typeFilter');
const distanceFilter = document.querySelector('.distanceFilter');
const categoryFilter = document.querySelector('.categoryFilter');
const filteredEvents = document.querySelector('.filteredEvents');

function renderFilterList() {
  filters.forEach((filter) => {
    if (filter.type === 'type') {
      filter.options.forEach((type) => {
        const optionType = document.createElement('option');
        optionType.textContent = type;
        optionType.setAttribute('value', type);
        typeFilter.append(optionType);
      });
    }
    if (filter.type === 'distance') {
      filter.options.forEach((distance) => {
        const optionDistance = document.createElement('option');
        optionDistance.textContent = distance;
        optionDistance.setAttribute('value', distance);
        distanceFilter.append(optionDistance);
      });
    }
    if (filter.type === 'category') {
      filter.options.forEach((category) => {
        const optionCategory = document.createElement('option');
        optionCategory.textContent = category;
        optionCategory.setAttribute('value', category);
        categoryFilter.append(optionCategory);
      });
    }
  });
}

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

function filterEvents() {
  type = typeFilter.value;
  distance = distanceFilter.value;
  category = categoryFilter.value;

  let filteredEvents = eventsStore;

  if (type !== 'Any type')
    filteredEvents = eventsStore.filter((event) => {
      return event.type === type;
    });
  if (distance !== 'Any distance')
    filteredEvents = filteredEvents.filter((event) => {
      return event.distance <= Number(distance);
    });
  if (category !== 'Any category')
    filteredEvents = filteredEvents.filter((event) => {
      return event.category === category;
    });
  renderEvents(filteredEvents);
}

function renderEvents(events) {
  filteredEvents.innerHTML = '';
  events.forEach((event) => {
    const div = document.createElement('div');
    div.classList.add('eventByFilter');
    div.innerHTML = `
      <img src="../assets/images/second_article.png" alt="" />
       ${
         event.type === 'online'
           ? `<div class='onlineFilteredEvent'><i class="fa-solid fa-video" style="color: #707070;"></i><span>Online Event</span></div>`
           : ''
       }
              <div class="eventByFilterText">
                <span class="eventByFilterDate">${formatDate(event.date)}</span>
                <span class="eventByFilterTitle"
                  >${event.title}</span
                >
                <span class="eventByFilterCategoryDistance">${event.category} (${
      event.distance
    } km)</span>
              </div>
      `;
    filteredEvents.append(div);
  });
}

typeFilter.addEventListener('change', filterEvents);
distanceFilter.addEventListener('change', filterEvents);
categoryFilter.addEventListener('change', filterEvents);

window.addEventListener('load', () => {
  renderFilterList();
  renderEvents(eventsStore);
});
