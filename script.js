document.addEventListener("DOMContentLoaded", () => {
  const addRowBtn = document.getElementById("addRow");
  const tableBody = document.querySelector("#unitsTable tbody");
  const copyBtn = document.getElementById("copyResult");
  const resultText = document.getElementById("resultText");

  function addRow(name = "", code = "", status = "في الخدمة", location = "لا شيء") {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td><input value="${name}" /></td>
      <td><input value="${code}" /></td>
      <td>
        <select>
          <option>في الخدمة</option>
          <option>مشغول</option>
          <option>مشغول - تدريب</option>
          <option>مشغول - اختبار</option>
          <option>خارج الخدمة</option>
        </select>
      </td>
      <td>
        <select>
          <option>لا شيء</option>
          <option>الشمال</option>
          <option>الجنوب</option>
          <option>الشرق</option>
          <option>الغرب</option>
          <option>الوسط</option>
          <option>ساندي</option>
          <option>بوليتو</option>
        </select>
      </td>
      <td class="actions">
        <button class="save">حفظ</button>
        <button class="delete">حذف</button>
      </td>`;

    row.querySelector(".delete").onclick = () => row.remove();
    row.querySelector(".save").onclick = () => generateResult();

    tableBody.appendChild(row);
  }

  function generateResult() {
    let result = "📌 استلام العمليات 📌\n\n";
    tableBody.querySelectorAll("tr").forEach(tr => {
      const tds = tr.querySelectorAll("td");
      const name = tds[0].querySelector("input").value;
      const code = tds[1].querySelector("input").value;
      const status = tds[2].querySelector("select").value;
      const location = tds[3].querySelector("select").value;

      let line = `${name} ${code}`;
      if (status !== "في الخدمة") line += ` (${status})`;
      if (location !== "لا شيء") line += ` - (${location})`;
      result += line + "\n";
    });
    resultText.textContent = result;
  }

  addRowBtn.onclick = () => addRow();
  copyBtn.onclick = () => {
    navigator.clipboard.writeText(resultText.textContent);
    alert("✅ تم النسخ بنجاح");
  };
});