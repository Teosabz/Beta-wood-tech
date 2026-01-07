const Footer = () => {
  return (
    <footer className="bg-wood-dark text-cream py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h3 className="font-display text-2xl font-bold mb-2">Beta-Wood Tech</h3>
          <p className="text-cream/80 mb-4">Quality Carpentry & Interior Finishing</p>
          <p className="text-sm text-cream/60">
            © {new Date().getFullYear()} Beta-Wood Tech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
