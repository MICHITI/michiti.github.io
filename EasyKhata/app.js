// Progressive enhancement: reads latest verified metadata from GitHub Releases update.json
(async function () {
  try {
    const res = await fetch(
      "https://github.com/MICHITI/EasyKhata-Releases/releases/latest/download/update.json",
      { cache: "no-store" }
    );
    if (!res.ok) return;
    const data = await res.json();
    if (data.version) {
      document.getElementById("version-badge").textContent = data.version;
    }
    if (data.releaseDate) {
      document.getElementById("date-badge").textContent = data.releaseDate;
      const cd = document.getElementById("changelog-date");
      if (cd) cd.textContent = data.releaseDate;
    }
    if (data.sha256) {
      document.getElementById("sha256-text").textContent = data.sha256;
    }
    if (data.downloadUrl && data.downloadUrl.startsWith("https://github.com/")) {
      document.getElementById("download-btn").href = data.downloadUrl;
    }
  } catch {
    // Static fallback already rendered cleanly in HTML.
  }
})();
