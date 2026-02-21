const loadData = () => {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "<tr><td colspan='9'>Đang tải dữ liệu...</td></tr>";

  fetch("http://localhost:3000/get-students")
    .then((res) => {
      if (!res.ok)
        return res.text().then((text) => {
          throw new Error(text);
        });
      return res.json();
    })
    .then((data) => {
      tbody.innerHTML = "";
      data.forEach((s) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${s.MaSV}</td><td>${s.HoTen}</td>
          <td>${s.NgaySinh ? new Date(s.NgaySinh).toLocaleDateString("vi-VN") : ""}</td>
          <td>${s.NoiSinh || ""}</td><td>${s.Nganh || ""}</td><td>${s.ChuyenNganh || ""}</td>
          <td>${s.NienKhoa || ""}</td><td><strong>${s.GPA}</strong></td><td>${s.GioiTinh || ""}</td>
        `;
        tbody.appendChild(tr);
      });
    })
    .catch((err) => {
      tbody.innerHTML = `<tr><td colspan='9' style='color:red; text-align:center'>Lỗi: ${err.message}</td></tr>`;
    });
};
window.onload = loadData;
