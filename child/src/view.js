import { createRoot } from "react-dom/client";
import "./style.scss";
import Style from "./Components/Common/Style";
import ShowPurpose from "./Components/Common/ShowPurpose";

document.addEventListener("bPlugins:child:loaded", () => {
  const childEls = document.querySelectorAll(
    ".wp-block-rac-child[data-attributes]",
  );

  childEls.forEach((el) => {
    const innerContentEl = el.querySelector("#rac-child-inner");
    if (!innerContentEl) return;

    let attributes = {};
    try {
      attributes = JSON.parse(el.dataset.attributes || "{}");
    } catch (e) {
      console.warn("Child: invalid attributes", e);
    }

    el.innerHTML = "";

    createRoot(el).render(
      <>
        <Style attributes={attributes} id={el.id} />
        <ShowPurpose attributes={attributes} contentEl={innerContentEl} />
      </>,
    );

    el.removeAttribute("data-attributes");
  });
});
