import { startAudio, stopAudio } from "./music.js";

// Function to toggle the info panel visibility
export function toggleInfoPanel(button, panel) {
    const infoContent = panel.querySelector("#info-content");

    if (infoContent.style.display === "none") {
        infoContent.style.display = "block"; // Show the info content
        button.textContent = "Hide";        // Update button text
    } else {
        infoContent.style.display = "none"; // Hide the info content
        button.textContent = "Show";        // Update button text
    }
}


// Function to setup event listeners
export function setupEventListeners(infoPanel, toggleInfoBtn, startAudioBtn, stopAudioBtn) {
    toggleInfoBtn.addEventListener("click", () => toggleInfoPanel(toggleInfoBtn, infoPanel));
    startAudioBtn.addEventListener("click", startAudio);
    stopAudioBtn.addEventListener("click", stopAudio);
}
