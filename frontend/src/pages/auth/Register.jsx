import { Link } from 'react-router-dom';

const Register = () => {
  const roles = [
    {
      title: 'Register as Donor',
      desc: 'List clean clothes and household items, select a verified recipient, and coordinate doorstep pickup.',
      icon: 'bi-person-heart',
      to: '/register/donor',
      btn: 'Register as Donor'
    },
    {
      title: 'Register as NGO',
      desc: 'Register your organization with verification documents to receive donation requests in Nagpur.',
      icon: 'bi-building',
      to: '/register/ngo',
      btn: 'Register as NGO'
    },
    {
      title: 'Register as Individual Beneficiary',
      desc: 'Register independently with ID and address proof to receive donations after admin verification.',
      icon: 'bi-person-badge',
      to: '/register/beneficiary',
      btn: 'Register as Beneficiary'
    }
  ];

  return (
    <div className="py-3">
      <div className="text-center mb-4">
        <h2 className="fw-bold">Join Daan Manch</h2>
        <p className="text-muted">Select your account type to begin registration</p>
      </div>

      <div className="row g-4 justify-content-center">
        {roles.map((r) => (
          <div className="col-md-6 col-lg-4" key={r.to}>
            <div className="dm-card p-4 h-100 d-flex flex-column">
              <i className={`bi ${r.icon} fs-1 text-dm-green mb-3`} />
              <h5 className="mb-2">{r.title}</h5>
              <p className="text-muted small flex-grow-1">{r.desc}</p>
              <Link to={r.to} className="btn btn-dm-primary w-100 mt-2">
                {r.btn}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center small text-muted mt-4">
        Already have an account?{' '}
        <Link to="/login" className="fw-semibold">
          Login here
        </Link>
      </p>
    </div>
  );
};

export default Register;
