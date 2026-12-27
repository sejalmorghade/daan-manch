const Terms = () => {
  return (
    <div className="container py-5" style={{ maxWidth: '850px' }}>
      <h1 className="fw-bold mb-3">Terms and Conditions</h1>
      <div className="dm-card p-4">
        <h5>1. Platform Role</h5>
        <p>
          Daan Manch is a digital coordination platform connecting donors with verified NGOs and
          Individual Beneficiaries in Nagpur, Maharashtra. Daan Manch does not directly collect,
          transport, or distribute items.
        </p>
        <h5>2. Item Condition</h5>
        <p>
          Donors must ensure all listed clothes and household items are clean, reusable, and in
          acceptable condition. Torn, broken, or unusable items must not be listed.
        </p>
        <h5>3. Submission & Acceptance Rules</h5>
        <p>
          Each donation is assigned to one selected recipient and one pickup address. Submitted
          donations cannot be edited or cancelled by the donor. Recipients may accept requests and
          coordinate pickup directly with donors.
        </p>
        <h5>4. No Monetary Transactions</h5>
        <p className="mb-0">
          Daan Manch does not facilitate payments, cash collection, or financial fundraising.
        </p>
      </div>
    </div>
  );
};

export default Terms;
