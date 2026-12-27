const About = () => {
  return (
    <div className="container py-5" style={{ maxWidth: '900px' }}>
      <h1 className="fw-bold mb-3">About Daan Manch</h1>
      <p className="lead text-muted mb-4">
        Daan Manch (दान मंच) — Give Again. Make a Difference.
      </p>

      <div className="dm-card p-4 mb-4">
        <h4>Our Purpose</h4>
        <p className="mb-0">
          Many households have unused, clean, and reusable clothes and household items that could
          meaningfully support others. At the same time, genuine NGOs and individuals in need often
          struggle to connect with willing donors. Daan Manch bridges this gap through a centralized,
          verified, and transparent web platform starting in Nagpur, Maharashtra.
        </p>
      </div>

      <div className="dm-card p-4 mb-4">
        <h4>How Daan Manch Operates</h4>
        <p className="mb-2">
          Daan Manch acts strictly as a digital coordination platform connecting donors with
          administrator-verified NGOs and Individual Beneficiaries.
        </p>
        <ul className="mb-0">
          <li>We do not directly collect, transport, store, or distribute donated items.</li>
          <li>We do not process payments, cash, or monetary fundraising.</li>
          <li>NGOs collect donations through their authorized representatives.</li>
          <li>Individual beneficiaries collect donations personally.</li>
        </ul>
      </div>

      <div className="dm-card p-4">
        <h4>Core Objectives</h4>
        <ul className="mb-0">
          <li>Encourage responsible reuse and reduce unnecessary household waste.</li>
          <li>Ensure trust via administrator verification of all NGOs and beneficiaries.</li>
          <li>Provide clear milestone tracking from submission to distribution.</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
