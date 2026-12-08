const params = new URLSearchParams(window.location.search);
const summary = document.querySelector("#application-summary");

const labels = {
  fname: "First Name",
  lname: "Last Name",
  email: "Email",
  phone: "Phone",
  orgname: "Business / Organization",
  timestamp: "Submitted"
};

if (summary) {
  const keys = Object.keys(labels);
  keys.forEach((key) => {
    const dt = document.createElement("dt");
    dt.textContent = labels[key];

    const dd = document.createElement("dd");
    const val = params.get(key);
    dd.textContent = val ? val : "Not provided";

    summary.appendChild(dt);
    summary.appendChild(dd);
  });
}