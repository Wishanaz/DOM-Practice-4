// Your JS progress milestones
const milestones = [
  { date: "2024-07-01", title: "Started learning JavaScript", description: "Learned variables, data types, operators and built first scripts." },
  { date: "2024-08-01", title: "Functions & Loops", description: "Practiced functions, loops, and logical exercises." },
  { date: "2024-10-01", title: "DOM Manipulation", description: "Built small projects to interact with HTML elements." },
  { date: "2025-01-01", title: "Callbacks & Promises", description: "Learned async flow and practiced tricky examples." },
  { date: "2025-02-01", title: "API Fetching", description: "Fetched JSON data and updated UI dynamically." },
  { date: "2025-11-01", title: "Advanced JS Concepts", description: "Practicing hard questions and improving JS skills." }
];

// Target the timeline list
const timelineList = document.querySelector(".timeline-list");

// Function to create a timeline item
function addTimelineItem(milestone) {
  const li = document.createElement("li");
  li.classList.add("timeline-item");

  li.innerHTML = `
    <time class="timeline-time" datetime="${milestone.date}">
      ${new Date(milestone.date).toLocaleString('default', { month: 'short', year: 'numeric' })}
    </time>
    <div class="timeline-content">
      <h3 class="timeline-title">${milestone.title}</h3>
      <p class="timeline-body">${milestone.description}</p>
    </div>
  `;

  timelineList.appendChild(li);
}

// Add all milestones first
milestones.forEach(addTimelineItem);

// Function to reveal items on scroll
function revealOnScroll() {
  const items = document.querySelectorAll(".timeline-item"); // query dynamically each time
  const triggerBottom = window.innerHeight * 0.85;

  items.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;

    if (itemTop < triggerBottom) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

// Listen to scroll
window.addEventListener("scroll", revealOnScroll);

// Initial check
revealOnScroll();
