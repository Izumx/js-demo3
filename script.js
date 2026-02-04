document.addEventListener("DOMContentLoaded", () => {
  const authorInput = document.getElementById("authorName");
  const titleInput = document.getElementById("blogTitle");
  const addBtn = document.getElementById("addBtn");
  const tableBody = document.getElementById("blogTableBody");

  let blogs = [];

  function renderTable() {
    tableBody.innerHTML = "";
    blogs.forEach((blog, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td><b>${blog.author}</b></td>
        <td>${blog.title}</td>
        <td>${blog.date}</td>
        <td><button onclick="deleteBlog(${index})">x</button></td>
      `;
      tableBody.appendChild(row);
    });
  }

  function addBlog() {
    const author = authorInput.value.trim();
    const title = titleInput.value.trim();

    if (author && title) {
      const today = new Date();
      const dateStr = today.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });

      blogs.unshift({ author, title, date: dateStr });
      renderTable();
      authorInput.value = "";
      titleInput.value = "";
    }
  }

  window.deleteBlog = function (index) {
    blogs.splice(index, 1);
    renderTable();
  };

  addBtn.addEventListener("click", addBlog);
  authorInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addBlog();
  });
  titleInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addBlog();
  });

  renderTable();
});
