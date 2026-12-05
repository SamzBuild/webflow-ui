const Section = ({ children, id, className="" }) => {
  return (
    <section className={`relative w-full py-12 ${className}`} id={id}>
      {children}
    </section>
  );
};

export default Section;
