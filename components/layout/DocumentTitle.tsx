"use client";

import { useEffect } from "react";
import { profile } from "@/data/profile";
import { getLanguage, languageChangeEvent } from "@/lib/language";
import { translate } from "@/lib/translations";

const titleLabels = [profile.headline, "GreenPoint — Digital Waste Bank Platform"];

export function DocumentTitle() {
  useEffect(() => {
    function updateTitle() {
      const title = document.title;
      const localizedTitle = titleLabels.reduce((result, en) => {
        const id = translate(en);
        return getLanguage() === "id" ? result.replace(en, id) : result.replace(id, en);
      }, title);
      if (localizedTitle !== title) document.title = localizedTitle;
    }

    // Next.js can write the route title after the language has already been selected.
    const observer = new MutationObserver(updateTitle);
    observer.observe(document.head, { childList: true, characterData: true, subtree: true });
    window.addEventListener(languageChangeEvent, updateTitle);
    updateTitle();

    return () => {
      observer.disconnect();
      window.removeEventListener(languageChangeEvent, updateTitle);
    };
  }, []);

  return null;
}
