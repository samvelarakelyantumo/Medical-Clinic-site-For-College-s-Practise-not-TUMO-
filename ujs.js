const form = document.getElementById("appointmentForm");
const formMessage = document.getElementById("formMessage");
const nameInput = document.getElementById("patientName");
const phoneInput = document.getElementById("phone");
const departmentInput = document.getElementById("department");
const dateInput = document.getElementById("visitDate");

function setMessage(text, isError = false) {
  if (!formMessage) return;
  formMessage.textContent = text;
  formMessage.dataset.status = isError ? "error" : "success";
}

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const today = getTodayDateString();

if (dateInput) {
  dateInput.min = today;
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput ? nameInput.value.trim() : "";
    const phone = phoneInput ? phoneInput.value.trim() : "";
    const department = departmentInput ? departmentInput.value.trim() : "";
    const date = dateInput ? dateInput.value : "";

    if (!name || !department || !date) {
      setMessage("Սխալ․ խնդրում ենք լրացնել բոլոր պարտադիր դաշտերը։", true);
      return;
    }

    if (name.length < 2) {
      setMessage("Սխալ․ անունը և ազգանունը պետք է պարունակեն առնվազն 2 նիշ։", true);
      nameInput?.focus();
      return;
    }

    if (phoneInput) {
      const normalizedPhone = phone.replace(/[\s()-]/g, "");
      const phoneRegex = /^\+?\d{8,15}$/;
      if (!normalizedPhone || !phoneRegex.test(normalizedPhone)) {
        setMessage("Սխալ․ մուտքագրեք վավեր հեռախոսահամար (օրինակ՝ +374 99 123456)։", true);
        phoneInput.focus();
        return;
      }
    }

    if (date < today) {
      setMessage("Սխալ․ ընտրված օրը չի կարող լինել անցյալում։", true);
      dateInput?.focus();
      return;
    }

    setMessage(
      `Շնորհակալություն, ${name}։ Ձեր հայտը (${department}, ${date}) ընդունված է։ Մենք կկապնվենք ձեզ հետ։`,
      false
    );
    form.reset();
    if (dateInput) {
      dateInput.min = getTodayDateString();
    }
  });
}