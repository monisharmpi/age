function updateDateTime() {
  const now = new Date();
  const dateTime = document.getElementById("liveDateTime");
  const year = document.getElementById("currentYear");
  if (dateTime) dateTime.textContent = now.toLocaleString();
  if (year) year.textContent = now.getFullYear();
}
updateDateTime();
setInterval(updateDateTime, 1000);


const guideFilter = document.getElementById("guideFilter");
if (guideFilter) {
  guideFilter.addEventListener("change", function () {
    const cards = document.querySelectorAll(".guide-card");
    cards.forEach(function (card) {
      if (guideFilter.value === "all" || card.dataset.category === guideFilter.value) {
        card.classList.remove("d-none");
      } else {
        card.classList.add("d-none");
      }
    });
  });
}


const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const attachment = document.getElementById("attachment");
  attachment.addEventListener("change", function () {
    const file = attachment.files[0];
    const feedback = document.getElementById("fileFeedback");
    if (!file) {
      feedback.textContent = "";
    } else if (file.size > 5 * 1024 * 1024) {
      feedback.textContent = "File is too large. Choose a file up to 5 MB.";
      feedback.className = "small mt-1 text-danger";
      attachment.value = "";
    } else {
      feedback.textContent = "Selected file: " + file.name;
      feedback.className = "small mt-1 text-success";
    }
  });

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      document.getElementById("formFeedback").textContent = "Please correct the highlighted fields.";
      document.getElementById("formFeedback").className = "mt-3 text-danger";
    } else {
      document.getElementById("formFeedback").textContent =
        "Your form is valid. This practice version does not send or store inquiries because it has no server connection.";
      document.getElementById("formFeedback").className = "mt-3 text-success";
      contactForm.reset();
      contactForm.classList.remove("was-validated");
      document.getElementById("fileFeedback").textContent = "";
    }
  });
}
