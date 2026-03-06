import React from 'react';

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-10">
      <div className="container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <p>© {new Date().getFullYear()} Civic Marriage Notices. Demo public information system.</p>
        <p className="text-slate-400">For demonstration purposes only, not an official government service.</p>
      </div>
    </footer>
  );
}

export default Footer;

