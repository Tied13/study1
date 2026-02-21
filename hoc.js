document.getElementById("studentForm").addEventListener("submit", (e) => {
  e.preventDefault();

  // Gom ĐẦY ĐỦ 9 thông tin từ Form web
  const studentData = {
    id: document.getElementById("stu_id").value,
    name: document.getElementById("stu_name").value,
    dob: document.getElementById("stu_dob").value,
    address: document.getElementById("stu_address").value,
    sector: document.getElementById("stu_sector").value,
    major: document.getElementById("stu_major").value,
    year: document.getElementById("stu_year").value,
    gpa: document.getElementById("stu_gpa").value,
    gender: document.getElementById("stu_gender").value,
  };

  fetch("http://localhost:3000/add-student", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(studentData),
  })
    .then((res) => res.text())
    .then((msg) => {
      alert(msg);
      e.target.reset(); // Xóa form sau khi lưu
    })
    .catch((err) => {
      alert("Lỗi: " + err);
    });
});
