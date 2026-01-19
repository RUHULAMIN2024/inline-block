import { useEffect, useRef } from "react";

const ShowPurpose = ({ attributes, contentEl }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !contentEl) return;
    containerRef.current.innerHTML = contentEl.innerHTML;
  }, [contentEl]);

  return (
    <div className="ragc-grand-child-frontend">
      <h2>grand child</h2>
      <div ref={containerRef} />
    </div>
  );
};

export default ShowPurpose;
