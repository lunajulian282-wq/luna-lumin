// 🎮 Lumin is the main game system (already handles games)

// Wait until everything is loaded
window.addEventListener("load", () => {

  // Check if Lumin exists
  if (typeof Lumin === "undefined") {
    console.error("Lumin failed to load. Check your CDN script.");
    return;
  }

  console.log("Lumin loaded successfully!");

  // Optional: you can interact with Lumin here (if supported)
  // Example placeholders (depends on Lumin API):
  // Lumin.showRandom();
  // Lumin.openSearch();

});
