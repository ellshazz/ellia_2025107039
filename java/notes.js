document.addEventListener("DOMContentLoaded", function () {

    // Senarai kod kursus
    const courses = [
        "IML513", "IMS511", "IMS560", "IMS564",
        "IMS565", "IMS566", "LCC501", "TGC451"
    ];

    const courseContainer = document.getElementById("courseCards");

    // Auto-generate kad kursus
    courses.forEach(course => {
        const col = document.createElement("div");
        col.className = "col-md-6 mb-3";

        col.innerHTML = `
            <div class="card shadow-sm custom-card">
                <div class="card-header fw-bold d-flex justify-content-between align-items-center">
                    <span>${course}</span>
                    <button class="btn btn-sm custom-toggle-btn" data-course="${course}">Expand</button>
                </div>

                <div class="card-body">
                    <input type="file" id="input-${course}" multiple>

                    <button class="btn custom-upload-btn mt-2 w-100" data-upload="${course}">
                        Upload Notes
                    </button>

                    <ul id="list-${course}" class="list-group mt-3" style="display:none;"></ul>
                </div>
            </div>
        `;

        courseContainer.appendChild(col);
    });

    // Event untuk semua button
    document.addEventListener("click", function (e) {

        // Upload notes
        if (e.target.dataset.upload) {
            addNote(e.target.dataset.upload);
        }

        // Expand/collapse
        if (e.target.dataset.course) {
            toggleNotes(e.target.dataset.course, e.target);
        }
    });

    // Tambah note
    function addNote(course) {
        const input = document.getElementById(`input-${course}`);
        const files = input.files;

        if (!files.length)
            return alert("Sila pilih file dahulu.");

        const list = document.getElementById(`list-${course}`);
        list.style.display = "block";

        Array.from(files).forEach(file => {
            const li = document.createElement("li");
            li.className = "list-group-item note-item";

            const fileURL = URL.createObjectURL(file);

            const link = document.createElement("a");
            link.href = fileURL;
            link.target = "_blank";
            link.textContent = file.name;
            link.className = "note-link";

            const delBtn = document.createElement("button");
            delBtn.className = "btn btn-sm btn-danger";
            delBtn.textContent = "Delete";
            delBtn.onclick = () => li.remove();

            li.appendChild(link);
            li.appendChild(delBtn);

            // Jika gambar → preview
            if (file.type.startsWith("image/")) {
                const img = document.createElement("img");
                img.style.maxWidth = "100%";
                img.style.marginTop = "10px";
                img.style.borderRadius = "8px";

                const reader = new FileReader();
                reader.onload = e => img.src = e.target.result;
                reader.readAsDataURL(file);

                li.appendChild(img);
            }

            list.appendChild(li);
        });

        input.value = "";
    }

    // Expand / collapse notes
    function toggleNotes(course, btn) {
        const list = document.getElementById(`list-${course}`);

        if (list.style.display === "none") {
            list.style.display = "block";
            btn.textContent = "Collapse";
        } else {
            list.style.display = "none";
            btn.textContent = "Expand";
        }
    }

});
