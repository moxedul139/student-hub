const subjects = {
  Physics: "https://drive.google.com/drive/folders/1qMEwdrEHNGFoWLVLZehCV4yo4nlK4ZlG?usp=sharing",
  Chemistry: "https://drive.google.com/drive/folders/10zRIhV0EhseKZvuFOiDWF5Vhtv5O8mew?usp=sharing",
  Mathematics: "https://drive.google.com/drive/folders/12kE-fmukVpsssQC8q8a5D5vmsH86-Poj?usp=sharing",
  Botany: "https://drive.google.com/drive/folders/10ftJ_mC0UJfPahVShWw_wCF7qxxTtJPW?usp=drive_link",
  Zoology: "https://drive.google.com/drive/folders/1Q5QkTkEMTfgbbkLf2jfIfNjVhzKivFZB?usp=sharingK",
  Bangla: "https://drive.google.com/drive/folders/1iqa_nLDYB8R9AZYRfXmGjWyBq36uln3-?usp=sharing",
  English: "https://drive.google.com/drive/folders/1NUqJMJoDTMEzC3aovmPpOQbNNUlm8w23?usp=sharing"
};

const container = document.getElementById("subjects");

for (let subject in subjects) {
  const div = document.createElement("div");
  div.className = "card";
  div.innerText = subject;
  div.onclick = () => {
    window.open(subjects[subject], "_blank");
  };
  container.appendChild(div);
}
document.getElementById("searchInput").addEventListener("keyup", function () {
  let value = this.value.toLowerCase();
  let cards = document.querySelectorAll(".subject-card");

  cards.forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});
function openAI() {
  window.open("https://chat.openai.com", "_blank");
}
