const grades = [];

const form = document.getElementById("grade-form");
const gradeInput = document.getElementById("grade-input");
const feedback = document.getElementById("feedback");
const averageElement = document.getElementById("average");
const approvedCountElement = document.getElementById("approved-count");
const failedCountElement = document.getElementById("failed-count");
const tableBody = document.getElementById("grades-table-body");
const approvedGradesElement = document.getElementById("approved-grades");
const roundedGradesElement = document.getElementById("rounded-grades");

form.addEventListener("submit", handleAddGrade);

/**
 * Handles grade form submission and validates values before storing.
 * @param {SubmitEvent} event - The form submit event.
 */
function handleAddGrade(event) {
  event.preventDefault();

  const value = Number(gradeInput.value);

  if (!isValidGrade(value)) {
    setFeedback("Digite uma nota válida entre 0 e 10.");
    return;
  }

  grades.push(value);
  gradeInput.value = "";
  setFeedback("");
  renderData();
}

/**
 * Checks whether a grade is a number between 0 and 10.
 * @param {number} grade - The grade value to validate.
 * @returns {boolean} True when the grade is valid.
 */
function isValidGrade(grade) {
  return Number.isFinite(grade) && grade >= 0 && grade <= 10;
}

/**
 * Re-renders stats, table and derived arrays.
 * @returns {void}
 */
function renderData() {
  const approvedGrades = grades.filter((grade) => grade >= 6);
  const failedGrades = grades.filter((grade) => grade < 6);
  const roundedGrades = grades.map((grade) => roundToOneDecimal(grade));

  averageElement.textContent = computeAverage(grades).toFixed(1);
  approvedCountElement.textContent = String(approvedGrades.length);
  failedCountElement.textContent = String(failedGrades.length);

  renderTableRows(grades, roundedGrades);
  approvedGradesElement.textContent = approvedGrades.length
    ? approvedGrades.join(", ")
    : "Nenhuma nota aprovada ainda.";
  roundedGradesElement.textContent = roundedGrades.length
    ? grades
        .map(
          (originalGrade, index) =>
            `${originalGrade.toFixed(2)} -> ${roundedGrades[index].toFixed(1)}`
        )
        .join(", ")
    : "Nenhuma nota cadastrada ainda.";
}

/**
 * Rounds a number to one decimal place.
 * @param {number} value - The number to round.
 * @returns {number} The rounded value with one decimal precision.
 */
function roundToOneDecimal(value) {
  return Math.round(value * 10) / 10;
}

/**
 * Calculates the average for a list of grades.
 * @param {number[]} list - The grades list.
 * @returns {number} The list average, or 0 when empty.
 */
function computeAverage(list) {
  if (!list.length) {
    return 0;
  }

  const total = list.reduce((sum, grade) => sum + grade, 0);
  return total / list.length;
}

/**
 * Builds table rows based on original and rounded grade arrays.
 * @param {number[]} originalGrades - Original grade values.
 * @param {number[]} roundedGrades - Rounded grade values.
 * @returns {void}
 */
function renderTableRows(originalGrades, roundedGrades) {
  tableBody.innerHTML = "";

  originalGrades.forEach((grade, index) => {
    const row = document.createElement("tr");
    const status = grade >= 6 ? "Aprovado" : "Reprovado";
    const statusClassName = grade >= 6 ? "ok" : "bad";

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${grade.toFixed(1)}</td>
      <td>${roundedGrades[index].toFixed(1)}</td>
      <td class="${statusClassName}">${status}</td>
    `;

    tableBody.appendChild(row);
  });
}

/**
 * Displays an inline feedback message.
 * @param {string} message - The message to display.
 * @returns {void}
 */
function setFeedback(message) {
  feedback.textContent = message;
}
