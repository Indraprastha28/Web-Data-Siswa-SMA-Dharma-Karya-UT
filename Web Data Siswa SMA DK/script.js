document.addEventListener("DOMContentLoaded", loadData);

document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let nim = document.getElementById("nim").value;
    let prodi = document.getElementById("prodi").value;
    let editIndex = document.getElementById("editIndex").value;

    let data = JSON.parse(localStorage.getItem("mahasiswaData")) || [];

    if (editIndex === "") {
        data.push({ nama, nim, prodi });
    } else {
        data[editIndex] = { nama, nim, prodi };
        document.getElementById("submitBtn").innerText = "Tambah Data";
    }

    localStorage.setItem("mahasiswaData", JSON.stringify(data));

    document.getElementById("studentForm").reset();
    document.getElementById("editIndex").value = "";

    loadData();
});
function loadData() {
    let data = JSON.parse(localStorage.getItem("mahasiswaData")) || [];
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    data.forEach((item, index) => {
        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama}</td>
                <td>${item.nim}</td>
                <td>${item.prodi}</td>
                <td>
                    <button class="actionBtn editBtn" onclick="editData(${index})">Edit</button>
                    <button class="actionBtn deleteBtn" onclick="deleteData(${index})">Hapus</button>
                </td>
            </tr>
        `;
    });
}
function editData(index) {
    let data = JSON.parse(localStorage.getItem("mahasiswaData")) || [];

    document.getElementById("nama").value = data[index].nama;
    document.getElementById("nim").value = data[index].nim;
    document.getElementById("prodi").value = data[index].prodi;

    document.getElementById("editIndex").value = index;
    document.getElementById("submitBtn").innerText = "Update Data";
}
function deleteData(index) {
    let data = JSON.parse(localStorage.getItem("mahasiswaData")) || [];
    data.splice(index, 1);

    localStorage.setItem("mahasiswaData", JSON.stringify(data));
    loadData();
}
