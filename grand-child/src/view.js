import { createRoot } from "react-dom/client";
import "./style.scss";
import Style from "./Components/Common/Style";
import ShowPurpose from "./Components/Common/ShowPurpose";

document.addEventListener("bPlugins:grandchild:loaded", () => {
  const els = document.querySelectorAll(
    ".wp-block-ragc-grand-child[data-attributes]",
  );

  els.forEach((el) => {
    const innerContentEl = el.querySelector("#ragc-grand-child-inner");
    if (!innerContentEl) return;

    let attributes = {};
    try {
      attributes = JSON.parse(el.dataset.attributes || "{}");
    } catch (e) {
      console.warn("GrandChild: invalid attributes", e);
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
