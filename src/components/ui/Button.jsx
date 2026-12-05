const Button = ({
  text,
  className = "",
  href,
  variant = "purple",
  onClick,
  btnType = "button",
}) => {
  const variation = {
    purple: "bg-primary text-white hover:bg-primary/80",
    neutral: "text-neutral-500 hover:text-primary",
    dark: "text-white bg-secondary hover:bg-black/20 hover:shadow-lg hover:shadow-black/20 hover:text-white/90",
  };

  const classes = `text-md inline-block cursor-pointer rounded-md transition-transform active:scale-95 ${variation[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        {text}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} type={btnType}>
      {text}
    </button>
  );
};

export default Button;
