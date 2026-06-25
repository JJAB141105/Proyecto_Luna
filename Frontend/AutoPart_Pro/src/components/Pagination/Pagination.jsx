import "./Pagination.css";

const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages < 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else if (page <= 4) {
      for (let i = 1; i <= 7; i++) pages.push(i);
    } else if (page >= totalPages - 3) {
      for (let i = totalPages - 6; i <= totalPages; i++) pages.push(i);
    } else {
      for (let i = page - 3; i <= page + 3; i++) pages.push(i);
    }
    return pages;
  };

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <span className="material-symbols-outlined">chevron_left</span>
        Anterior
      </button>

      {getPageNumbers().map((n) => (
        <button
          key={n}
          className={`pagination-num ${page === n ? "pagination-num--active" : ""}`}
          onClick={() => onPageChange(n)}
        >
          {n}
        </button>
      ))}

      <button
        className="pagination-btn"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Siguiente
        <span className="material-symbols-outlined">chevron_right</span>
      </button>
    </div>
  );
};

export default Pagination;
