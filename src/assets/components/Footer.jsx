function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-center items-center gap-4">
        <p className="text-sm">
          © {new Date().getFullYear()} NUFICI — Layanan Surat-Menyurat
        </p>
        
      </div>
    </footer>
  );
}

export default Footer;
