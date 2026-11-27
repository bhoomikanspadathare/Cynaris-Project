export function SkipLink() {
  return (
    <a
      href="#cyn-main-content"
      className="cyn-skip-link"
      style={{
        position: "fixed",
        top: 8,
        left: 8,
        zIndex: 1000,
        padding: "8px 14px",
        background: "var(--cyn-action-primary-bg)",
        color: "var(--cyn-action-primary-fg)",
        borderRadius: "var(--cyn-radius-md)",
        fontSize: "var(--cyn-font-size-sm)",
        fontWeight: 500,
        textDecoration: "none",
        transform: "translateY(-200%)",
        transition: "transform var(--cyn-duration-fast) var(--cyn-ease-out)",
      }}
      onFocus={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
      onBlur={(e) => {
        e.currentTarget.style.transform = "translateY(-200%)";
      }}
    >
      Skip to main content
    </a>
  );
}