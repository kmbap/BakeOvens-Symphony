import "./Button.css";

const Button = ({ children, loading, variant = "primary", ...props }) => {
  return (
    <button
      className={`btn btn-${variant}`}
      disabled={loading} // disables interaction when loading
      {...props}
    >
      {loading ? ( // conditional rendering
        <>
          <span className="spinner">Loading...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;

// children = components under/inside button
// React: props; HTML: attributes
// loading = loading state e.g. animation, etc.
// ... = spread operator
