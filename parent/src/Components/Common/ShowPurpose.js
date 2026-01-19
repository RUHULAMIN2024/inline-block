import { useEffect, useRef } from "react";

const ShowPurpose = ({ attributes, content }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !content) return;

    el.innerHTML = content.innerHTML;

    document.dispatchEvent(new Event("bPlugins:child:loaded"));
  }, [content]);

  return (
    <div className="rap-show-purpose">
      <h2>Parent Block</h2>

      <div ref={containerRef} />
    </div>
  );
};

export default ShowPurpose;
