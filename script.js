const API_BASE = "https://aapki-project-backend.onrender.com"; // your backend URL

// Load videos on homepage
if (document.getElementById("videoGrid")) {
    fetch(`${API_BASE}/api/videos`)
    .then(res => res.json())
    .then(data => {
        const grid = document.getElementById("videoGrid");

        if (data.length === 0) {
            grid.innerHTML = "<p>No videos uploaded yet. <a href='upload.html'>Upload one!</a></p>";
            return;
        }

        data.forEach(video => {
            const div = document.createElement("div");
            div.className = "video-card";

            div.innerHTML = `
                <video controls>
                    <source src="${API_BASE}/uploads/${video.filePath}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
                <div class="video-info">
                    <div class="video-avatar"></div>
                    <div class="video-text">
                        <div class="video-title">${video.title}</div>
                        <div class="video-meta">Aapki Channel • Just now</div>
                        <button class="delete-btn" data-id="${video._id}">Delete</button>
                    </div>
                </div>
            `;

            grid.appendChild(div);
        });

        // Delete handlers...
        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.getAttribute("data-id");
                if (!confirm("Are you sure you want to delete this video?")) return;

                try {
                    const res = await fetch(`${API_BASE}/api/videos/${id}`, {
                        method: "DELETE"
                    });

                    const msg = await res.json();
                    alert(msg);

                    if (res.ok) {
                        btn.closest(".video-card").remove();
                    }
                } catch (err) {
                    console.error("Error deleting video:", err);
                    alert("Error deleting video");
                }
            });
        });
    })
    .catch(error => {
        console.error("Error loading videos:", error);
        document.getElementById("videoGrid").innerHTML = 
            "<p>Error loading videos. Make sure the server is running.</p>";
    });
}