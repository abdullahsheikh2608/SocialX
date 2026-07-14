function Button({ text, type = "submit" }) {
  return (
    <button type={type}>
      {text}
    </button>
  );
}

export default Button;