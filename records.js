/* ==============================================================
   records.js — public, no-login-required table of every check-in,
   newest first, filterable by grade and section.
   ============================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const body = document.getElementById('records-body');
  const emptyEl = document.getElementById('records-empty');
  const gradeInput = document.getElementById('search-grade');
  const sectionInput = document.getElementById('search-section');
  const clearBtn = document.getElementById('clear-search-btn');

  function render() {
    const gradeFilter = gradeInput.value.trim().toLowerCase();
    const sectionFilter = sectionInput.value.trim().toLowerCase();

    const records = WMMS.getRecords()
      .slice()
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .filter(r =>
        (!gradeFilter || r.grade.toLowerCase().includes(gradeFilter)) &&
        (!sectionFilter || r.section.toLowerCase().includes(sectionFilter))
      );

    body.innerHTML = '';

    if (!records.length) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;

    records.forEach((r) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="Section">${r.label || `Grade ${r.grade} - Section ${r.section}`}</td>
        <td data-label="Date">${r.date}</td>
        <td data-label="Time">${r.time}</td>
      `;
      body.appendChild(tr);
    });
  }

  gradeInput.addEventListener('input', render);
  sectionInput.addEventListener('input', render);
  clearBtn.addEventListener('click', () => {
    gradeInput.value = '';
    sectionInput.value = '';
    render();
  });

  render();
});
