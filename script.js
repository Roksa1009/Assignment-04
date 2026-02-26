const jobsData = [
  {id:1, company:"Google", position:"Frontend Developer", 
    location:"Remote", type:"Full-Time", salary:"$110,000", 
    description:"Develop scalable UI systems using modern JavaScript frameworks.", 
    status:"all"},
    
  {id:2, company:"Microsoft", position:"Backend Engineer", location:"Seattle", type:"Full-Time",
     salary:"$120,000", description:"Build APIs and distributed systems for enterprise services.", 
     status:"all"},

  {id:3, company:"Amazon", position:"Cloud Engineer", location:"Austin", 
    type:"Full-Time", salary:"$115,000", description:"Design and deploy cloud-native applications.", status:"all"},

  {id:4, company:"Netflix", position:"UI Designer", location:"Los Angeles", type:"Contract", salary:"$95,000",
     description:"Create modern user experiences for streaming products.", status:"all"},

  {id:5, company:"Meta", position:"React Developer", location:"New York", type:"Full-Time", salary:"$105,000",
     description:"Build reusable React components and scalable architecture.", status:"all"},

  {id:6, company:"Tesla", position:"Software Engineer", location:"California", type:"Full-Time", salary:"$130,000",
     description:"Develop embedded systems and automation software.", status:"all"},

  {id:7, company:"Airbnb", position:"Product Engineer", location:"Remote", type:"Full-Time", salary:"$108,000",
     description:"Collaborate across teams to ship impactful features.", status:"all"},

  {id:8, company:"Spotify", position:"Mobile Developer", location:"Berlin", type:"Full-Time", salary:"$100,000",
    description:"Develop cross-platform mobile streaming features.", status:"all"},
];




let currentTab = "all";

const jobsContainer = document.getElementById("jobsContainer");
const emptyState = document.getElementById("emptyState");
const tabCount = document.getElementById("tabCount");

function renderJobs() {
  jobsContainer.innerHTML = "";

  const filtered = currentTab === "all"
    ? jobsData
    : jobsData.filter(job => job.status === currentTab);

  tabCount.innerText = `${filtered.length} Jobs`;

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  } else {
    emptyState.classList.add("hidden");
  }

  filtered.forEach(job => {
    const card = document.createElement("div");
    card.className = "job-card";

    card.innerHTML = `
      <h3>${job.position}</h3>
      <strong>${job.company}</strong>
      <div class="job-meta">${job.location} • ${job.type}</div>
      <div class="job-meta">${job.salary}</div>
      <p>${job.description}</p>
      <div class="job-actions">
        <button class="btn btn-interview">Interview</button>
        <button class="btn btn-rejected">Rejected</button>
        <button class="btn btn-delete">Delete</button>
      </div>
    `;



    const interviewBtn = card.querySelector(".btn-interview");
    const rejectedBtn = card.querySelector(".btn-rejected");
    const deleteBtn = card.querySelector(".btn-delete");

    interviewBtn.onclick = () => {
      job.status = job.status === "interview" ? "all" : "interview";
      updateDashboard();
      renderJobs();
    };

    rejectedBtn.onclick = () => {
      job.status = job.status === "rejected" ? "all" : "rejected";
      updateDashboard();
      renderJobs();
    };

    deleteBtn.onclick = () => {
      const index = jobsData.findIndex(j => j.id === job.id);
      jobsData.splice(index, 1);
      updateDashboard();
      renderJobs();
    };

    jobsContainer.appendChild(card);
  });
}




function updateDashboard() {
  document.getElementById("allCount").innerText = jobsData.length;
  document.getElementById("interviewCount").innerText =
    jobsData.filter(job => job.status === "interview").length;
  document.getElementById("rejectedCount").innerText =
    jobsData.filter(job => job.status === "rejected").length;
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentTab = tab.dataset.tab;
    renderJobs();
  };
});

updateDashboard();
renderJobs();