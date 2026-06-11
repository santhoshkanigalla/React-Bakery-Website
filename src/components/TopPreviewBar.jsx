import "../styles/navbar.css";

function TopPreviewBar({ setViewWidth }) {
  return (
    <div className="preview-bar">

      <button onClick={() => setViewWidth("100%")}>
        🖥️
      </button>

      <button onClick={() => setViewWidth("1200px")}>
        💻
      </button>

      <button onClick={() => setViewWidth("768px")}>
        📱
      </button>

      <button onClick={() => setViewWidth("480px")}>
        📲
      </button>

    </div>
  );
}

export default TopPreviewBar;