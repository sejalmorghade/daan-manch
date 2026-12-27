import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="dm-hero">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="badge bg-dm-beige text-dm-brown px-3 py-2 mb-3">
                <i className="bi bi-geo-alt-fill me-1" /> Active in Nagpur, Maharashtra
              </span>
              <h1 className="display-5 fw-bold mb-3">
                Daan Manch <span className="text-dm-green">(दान मंच)</span>
              </h1>
              <p className="lead fw-semibold text-dm-brown mb-2">
                Give Again. Make a Difference.
              </p>
              <p className="text-muted mb-4" style={{ maxWidth: '600px' }}>
                A trusted community platform connecting generous donors with verified NGOs and
                individual beneficiaries to donate clean, reusable clothes and household items.
                Coordinate doorstep pickup and track every milestone transparently.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/register/donor" className="btn btn-dm-primary btn-lg">
                  <i className="bi bi-heart me-2" /> Donate Now
                </Link>
                <Link to="/how-it-works" className="btn btn-dm-outline btn-lg">
                  How It Works
                </Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="dm-card p-4">
                <h5 className="mb-3">
                  <i className="bi bi-shield-check text-dm-green me-2" />
                  Join Daan Manch
                </h5>
                <div className="d-grid gap-2">
                  <Link to="/register/donor" className="btn btn-dm-primary text-start">
                    <i className="bi bi-person-heart me-2" /> Register as Donor
                  </Link>
                  <Link to="/register/ngo" className="btn btn-dm-outline text-start">
                    <i className="bi bi-building me-2" /> Register as NGO
                  </Link>
                  <Link to="/register/beneficiary" className="btn btn-dm-outline text-start">
                    <i className="bi bi-person-badge me-2" /> Register as Individual Beneficiary
                  </Link>
                  <Link to="/login" className="btn btn-light border text-start">
                    <i className="bi bi-box-arrow-in-right me-2" /> Already registered? Login
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold">How Daan Manch Works</h2>
            <p className="text-muted mb-0">
              Simple, transparent coordination between donors and verified recipients.
            </p>
          </div>
          <div className="row g-4">
            {[
              {
                step: '1. List Items',
                icon: 'bi-bag-heart',
                text: 'Donors list clean, reusable clothes or household items with quantities and optional photos.'
              },
              {
                step: '2. Select Recipient',
                icon: 'bi-patch-check',
                text: 'Choose one admin-verified NGO or Individual Beneficiary in Nagpur.'
              },
              {
                step: '3. Coordinate Pickup',
                icon: 'bi-calendar2-check',
                text: 'Recipient accepts the request and coordinates doorstep pickup with the donor.'
              },
              {
                step: '4. Track Progress',
                icon: 'bi-graph-up-arrow',
                text: 'Follow clear milestones from Donation Created to Collected and Distributed.'
              }
            ].map((card) => (
              <div className="col-sm-6 col-lg-3" key={card.step}>
                <div className="dm-card p-4 h-100">
                  <i className={`bi ${card.icon} fs-2 text-dm-green mb-3 d-block`} />
                  <h5>{card.step}</h5>
                  <p className="text-muted small mb-0">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Categories */}
      <section className="py-5 bg-dm-sage">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold">What You Can Donate</h2>
            <p className="text-muted mb-0">
              All donated items must be clean, reusable, and in good condition.
            </p>
          </div>
          <div className="row g-3 justify-content-center">
            {[
              { name: 'Clothes', desc: 'Men, women, kids, winter wear, ethnic wear', icon: 'bi-person-standing-dress' },
              { name: 'Footwear', desc: 'Clean pairs of shoes, sandals, school shoes', icon: 'bi-bag' },
              { name: 'Books & Stationery', desc: 'Textbooks, storybooks, notebooks', icon: 'bi-book' },
              { name: 'Toys & Games', desc: 'Safe toys, board games, sports items', icon: 'bi-puzzle' },
              { name: 'Household Items', desc: 'Bedding, blankets, kitchenware, bags', icon: 'bi-house-heart' }
            ].map((cat) => (
              <div className="col-sm-6 col-md-4 col-lg-2" key={cat.name} style={{ minWidth: '200px' }}>
                <div className="dm-card p-3 text-center h-100">
                  <i className={`bi ${cat.icon} fs-3 text-dm-green mb-2 d-block`} />
                  <h6 className="mb-1">{cat.name}</h6>
                  <p className="small text-muted mb-0">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Scope Notice */}
      <section className="py-5">
        <div className="container">
          <div className="dm-card p-4 p-md-5 text-center">
            <h3 className="mb-2">Ready to Make a Difference?</h3>
            <p className="text-muted mx-auto mb-4" style={{ maxWidth: '680px' }}>
              Daan Manch is a coordination platform—we never charge fees, handle money, or sell
              donated items. Every item goes directly from donor to your chosen verified recipient.
            </p>
            <Link to="/register" className="btn btn-dm-primary btn-lg">
              Get Started Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
