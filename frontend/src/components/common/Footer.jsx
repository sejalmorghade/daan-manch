import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="dm-footer mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-5">
            <h5 className="text-white mb-2">Daan Manch (दान मंच)</h5>
            <p className="small mb-2" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Give Again. Make a Difference. A community platform connecting donors with verified
              NGOs and individual beneficiaries in Nagpur, Maharashtra for reusable clothes and
              household items.
            </p>
            <p className="small mb-0" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Note: Daan Manch coordinates donation requests and pickup scheduling; it does not
              directly collect, transport, or handle monetary transactions.
            </p>
          </div>
          <div className="col-6 col-md-3">
            <h6 className="text-white mb-2">Platform</h6>
            <ul className="list-unstyled small mb-0 d-flex flex-column gap-1">
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/how-it-works">How It Works</Link>
              </li>
              <li>
                <Link to="/faqs">FAQs</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div className="col-6 col-md-4">
            <h6 className="text-white mb-2">Legal & Participation</h6>
            <ul className="list-unstyled small mb-0 d-flex flex-column gap-1">
              <li>
                <Link to="/terms">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/register">Register on Daan Manch</Link>
              </li>
              <li>
                <Link to="/login">Account Login</Link>
              </li>
            </ul>
          </div>
        </div>
        <hr className="border-light opacity-25 my-3" />
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center small">
          <span>© {new Date().getFullYear()} Daan Manch. All rights reserved.</span>
          <span>Initial Operating City: Nagpur, Maharashtra</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
