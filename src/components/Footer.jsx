import logo from "../assets/logo.png";

const productLinks = ["Home", "Technologies", "Projects"];
const companyLinks = ["About", "Contact", "Careers"];
const legalLinks = ["Privacy Policy", "Terms of Service"];
const socialLinks = ["GitHub", "Twitter", "LinkedIn"];

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="text-sm font-bold uppercase tracking-wide text-slate-900">{title}</h4>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="text-sm text-slate-500 hover:text-pink-600">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer id="contact" className="mt-12 border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid gap-10 text-center md:grid-cols-2 md:text-left lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <img src={logo} alt="Dev Stack" className="mx-auto h-8 md:mx-0" />
            <p className="mx-auto mt-4 max-w-sm text-sm text-slate-500 md:mx-0">
              Curated tools, technologies, and resources for developers building modern software.
            </p>
            <div className="mt-6 flex justify-center gap-4 md:justify-start">
              {socialLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm font-medium text-slate-700 hover:text-pink-600"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Product" links={productLinks} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Legal" links={legalLinks} />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-sm text-slate-400 md:flex-row">
          <p>© 2026 Dev Stack. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-pink-600">Privacy</a>
            <a href="#" className="hover:text-pink-600">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;