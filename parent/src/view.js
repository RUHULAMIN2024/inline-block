import { createRoot } from "react-dom/client";
import Style from "./Components/Common/Style";
import ShowPurpose from "./Components/Common/ShowPurpose";
import "./style.scss";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".wp-block-rap-parent").forEach((parentEl) => {
    const innerContentEl = parentEl.querySelector("#rap-parent-inner");

    if (!innerContentEl) return;

    let attributes = {};
    try {
      attributes = JSON.parse(parentEl.dataset.attributes || "{}");
    } catch (e) {
      console.warn("Invalid attributes JSON", e);
    }

    parentEl.innerHTML = "";

    createRoot(parentEl).render(
      <>
        <Style attributes={attributes} id={parentEl.id} />
        <ShowPurpose attributes={attributes} content={innerContentEl} />
      </>,
    );

    parentEl.removeAttribute("data-attributes");
  });
});
