// static/js/toast.js <!-- JavaScript comment indicating file path and purpose -->
(function () { // Immediately Invoked Function Expression (IIFE) to create isolated scope
  const toast = document.getElementById('toast'); // Gets reference to toast element by ID
  if (!toast) return; // Returns early if toast element doesn't exist

  const titleEl = document.getElementById('toast-title'); // Gets reference to toast title element by ID
  const msgEl = document.getElementById('toast-message'); // Gets reference to toast message element by ID
  const iconEl = document.getElementById('toast-icon'); // Gets reference to toast icon element by ID
  const progressEl = document.getElementById('toast-progress'); // Gets reference to toast progress bar element by ID
  const closeBtn = document.getElementById('toast-close'); // Gets reference to toast close button element by ID

  let hideTimer = null; // Variable to store timeout ID for auto-hiding toast
  let progressTimer = null; // Variable to store interval ID for progress bar animation

  const TYPE_STYLES = { // Object mapping toast types to their styling configurations
    success: { icon: '✅', border: 'border-green-500', bar: 'bg-green-500' }, // Success type: green checkmark icon, green border, green progress bar
    error:   { icon: '❌', border: 'border-red-500',   bar: 'bg-red-500'   }, // Error type: red X icon, red border, red progress bar
    info:    { icon: 'ℹ️', border: 'border-blue-500',  bar: 'bg-blue-500'  }, // Info type: blue info icon, blue border, blue progress bar
    warning: { icon: '⚠️', border: 'border-yellow-500',bar: 'bg-yellow-500'}, // Warning type: yellow warning icon, yellow border, yellow progress bar
  }; // Ends TYPE_STYLES object

  function clearTimers() { // Defines function to clear all active timers
    if (hideTimer) clearTimeout(hideTimer); // Clears hide timer if it exists
    if (progressTimer) clearInterval(progressTimer); // Clears progress timer if it exists
    hideTimer = null; progressTimer = null; // Resets timer variables to null
  } // Ends clearTimers function

  function resetClasses() { // Defines function to reset toast CSS classes to hidden state
    toast.classList.remove('opacity-100','translate-y-0'); // Removes visible state classes (fully opaque, no translation)
    toast.classList.add('opacity-0','translate-y-10','pointer-events-none'); // Adds hidden state classes (transparent, translated down, no pointer events)

    // remove old border color classes <!-- JavaScript comment explaining border color class removal -->
    toast.classList.remove('border-green-500','border-red-500','border-blue-500','border-yellow-500'); // Removes all possible border color classes
    // reset progress bar width & color <!-- JavaScript comment explaining progress bar reset -->
    progressEl.style.width = '0%'; // Resets progress bar width to 0%
    progressEl.classList.remove('bg-green-500','bg-red-500','bg-blue-500','bg-yellow-500'); // Removes all possible progress bar color classes
  } // Ends resetClasses function

  function applyType(type) { // Defines function to apply styling based on toast type
    const sty = TYPE_STYLES[type] || TYPE_STYLES.info; // Gets style configuration for type, defaults to info if type not found
    iconEl.textContent = sty.icon; // Sets icon element text content to type's icon
    toast.classList.add(sty.border); // Adds border color class to toast based on type
    progressEl.classList.add(sty.bar); // Adds progress bar color class based on type
  } // Ends applyType function

  function showToast(title, message, type = 'info', duration = 3000) { // Defines function to show toast notification with title, message, type (defaults to 'info'), and duration (defaults to 3000ms)
    clearTimers(); // Clears any existing timers
    resetClasses(); // Resets toast to initial hidden state
    applyType(type); // Applies styling based on toast type

    titleEl.textContent = title || ''; // Sets title element text content (empty string if no title provided)
    msgEl.textContent = message || ''; // Sets message element text content (empty string if no message provided)

    // show <!-- JavaScript comment indicating toast display -->
    toast.classList.remove('opacity-0','translate-y-10','pointer-events-none'); // Removes hidden state classes
    toast.classList.add('opacity-100','translate-y-0'); // Adds visible state classes (fully opaque, no translation)

    // progress animation <!-- JavaScript comment explaining progress bar animation -->
    let elapsed = 0; // Variable to track elapsed time in milliseconds
    const step = 25; // Animation step interval in milliseconds (25ms for smooth animation)
    progressTimer = setInterval(() => { // Sets up interval to update progress bar
      elapsed += step; // Increments elapsed time by step amount
      const pct = Math.min(100, (elapsed / duration) * 100); // Calculates progress percentage (capped at 100%)
      progressEl.style.width = pct + '%'; // Updates progress bar width based on percentage
      if (elapsed >= duration) { // Checks if duration has been reached
        clearInterval(progressTimer); // Clears progress timer interval
        progressTimer = null; // Resets progress timer variable to null
      } // Ends if statement
    }, step); // Ends setInterval, repeats every step milliseconds

    // auto hide <!-- JavaScript comment explaining auto-hide functionality -->
    hideTimer = setTimeout(hideToast, duration); // Sets timeout to automatically hide toast after duration
  } // Ends showToast function

  function hideToast() { // Defines function to hide toast notification
    clearTimers(); // Clears all active timers
    toast.classList.remove('opacity-100','translate-y-0'); // Removes visible state classes
    toast.classList.add('opacity-0','translate-y-10','pointer-events-none'); // Adds hidden state classes
  } // Ends hideToast function

  // close button <!-- JavaScript comment indicating close button event handler -->
  if (closeBtn) closeBtn.addEventListener('click', hideToast); // Adds click event listener to close button if it exists

  // allow firing via custom event: <!-- JavaScript comment explaining custom event support -->
  // document.dispatchEvent(new CustomEvent('show-toast', { detail: { title, message, type, duration } })); <!-- Commented example of custom event usage -->
  document.addEventListener('show-toast', (e) => { // Adds event listener for 'show-toast' custom event
    const { title, message, type, duration } = e.detail || {}; // Destructures event detail object (title, message, type, duration) or empty object if no detail
    showToast(title, message, type, duration); // Calls showToast function with parameters from event detail
  }); // Ends event listener

  // expose globally for direct calls <!-- JavaScript comment explaining global function exposure -->
  window.showToast = showToast; // Makes showToast function available globally via window object
})(); // Ends IIFE and immediately invokes it
