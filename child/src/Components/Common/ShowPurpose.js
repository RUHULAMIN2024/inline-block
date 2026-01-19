import { useEffect, useRef } from "react";

const ShowPurpose = ({ attributes, contentEl }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !contentEl) return;

    containerRef.current.innerHTML = contentEl.innerHTML;

    // 🔔 tell grandchild it can mount now
    document.dispatchEvent(new Event("bPlugins:grandchild:loaded"));
  }, [contentEl]);

  return (
    <div className="rac-child-frontend">
      <h2>child</h2>
      <div ref={containerRef} />
    </div>
  );
};

export default ShowPurpose;
