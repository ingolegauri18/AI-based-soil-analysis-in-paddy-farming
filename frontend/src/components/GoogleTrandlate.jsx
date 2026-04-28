// src/components/GoogleTranslate.jsx
import React, { useEffect } from "react";
import "./GoogleTranslate.css"; // we'll add CSS below

/**
 * Google Translate React component
 * - Loads the global widget (script added in index.html)
 * - Renders three nice buttons for en / hi / mr
 * - Switches language by changing the hidden select that Google provides
 *
 * Note: some adblockers may block the Google Translate script. If so, widget won't work.
 */

export default function GoogleTranslate() {
  useEffect(() => {
    // If already loaded, nothing to do.
    if (window.google && window.google.translate) return;

    // The script is inserted in index.html and calls window.googleTranslateElementInit on load.
    // We keep this effect in case you want to dynamically add script instead.
  }, []);

  // Programmatically change language by selecting value on the ".goog-te-combo" select
  const changeLanguage = (lang) => {
    // If widget not ready, try later
    const trySet = () => {
      const combo = document.querySelector(".goog-te-combo");
      if (!combo) {
        // Try again shortly (widget may not have rendered yet)
        setTimeout(trySet, 300);
        return;
      }
      combo.value = lang;
      // dispatch change event so Google takes notice
      const ev = document.createEvent("HTMLEvents");
      ev.initEvent("change", true, true);
      combo.dispatchEvent(ev);
    };

    trySet();
  };

  // Also provide a "reset" to English (to remove translations)
  const resetLanguage = () => {
    changeLanguage("en");
  };

  return (
    <div className="gt-container">
      <button className="gt-btn" onClick={() => changeLanguage("en")}>
        English
      </button>

      <button className="gt-btn" onClick={() => changeLanguage("hi")}>
        हिन्दी
      </button>

      <button className="gt-btn" onClick={() => changeLanguage("mr")}>
        मराठी
      </button>

      {/* Hidden fallback default widget (kept hidden). Google builds a select with class "goog-te-combo". */}
      <div id="google_translate_element" style={{ display: "none" }} />
    </div>
  );
}
