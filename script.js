(function () {
  const DISPLAY_ID = "countDisplay";
  const BUTTON_ID = "clickBtn";
  const RESET_ID = "resetBtn";
  const STORE_KEY = "ss_click_count";

  const display = document.getElementById(DISPLAY_ID);
  const button = document.getElementById(BUTTON_ID);
  const reset = document.getElementById(RESET_ID);

  // Initialize year in footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // Initialize count (load from localStorage or 0)
  const getCount = () => Number(localStorage.getItem(STORE_KEY) || 0);
  const setCount = (n) => localStorage.setItem(STORE_KEY, String(n));

  const render = () => {
    display.textContent = getCount();
  };

  // Click handler
  button.addEventListener("click", () => {
    const next = getCount() + 1;
    setCount(next);
    render();

    // Tiny pop animation
    button.style.transform = "scale(1.03)";
    setTimeout(() => (button.style.transform = "scale(1)"), 90);
  });

  // Reset handler (optional)
  reset.addEventListener("click", () => {
    setCount(0);
    render();
  });

  // First paint
  render();
})();

// --- Current Time Clock ---
function updateTime() {
  const now = new Date();
  const formatted = now.toLocaleTimeString();
  document.getElementById("timeDisplay").textContent = formatted;
}

// Update every second
setInterval(updateTime, 1000);
updateTime();

