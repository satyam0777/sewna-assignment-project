const Logo = ({ onClick }) => {
  return (
    <div 
      className="logo-font text-base sm:text-lg md:text-xl lg:text-2xl text-black transition-transform duration-300 cursor-pointer" 
      onClick={onClick}
      style={{
        fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
        letterSpacing: '-0.02em',
        textShadow: 'rgba(0, 0, 0, 0.1) 0px 1px 2px',
        display: 'flex',
        alignItems: 'baseline',
        color: 'rgb(0, 182, 127)'
      }}
    >
      <span style={{ fontFamily: 'Pacifico, cursive', fontWeight: 100 }}>se</span>
      <span style={{ 
        fontFamily: 'Poppins, sans-serif', 
        fontWeight: 650, 
        fontSize: 'clamp(1rem, 3vw, 1.7rem)', 
        letterSpacing: '-0.2em' 
      }}>
        W
        <i style={{ 
          fontSize: 'clamp(1rem, 3vw, 1.7rem)', 
          fontFamily: 'Poppins, sans-serif', 
          fontStyle: 'italic', 
          letterSpacing: '0em' 
        }}>
          N
        </i>
      </span>
      <span style={{ 
        fontFamily: 'Poppins, sans-serif', 
        fontWeight: 450, 
        letterSpacing: '-0.02em', 
        fontSize: 'clamp(1.3rem, 3.5vw, 2.2rem)' 
      }}>
        a.
      </span>
    </div>
  );
};

export default Logo;
