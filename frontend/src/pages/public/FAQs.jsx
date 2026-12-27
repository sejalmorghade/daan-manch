const FAQ_ITEMS = [
  {
    q: 'How do I register as a donor?',
    a: 'Click Register -> Donor, enter your name, email, 10-digit mobile number, and password. You can immediately add pickup addresses and create donations.'
  },
  {
    q: 'What items can I donate?',
    a: 'Clean, reusable clothes, footwear, books, toys, and household items in acceptable condition. Broken, torn, or unusable items are not accepted.'
  },
  {
    q: 'How are NGOs and Individual Beneficiaries verified?',
    a: 'NGOs submit 5 required organization & representative documents. Individual Beneficiaries submit 1 Government Identity Proof and 1 Address Proof (masked Aadhaar is accepted; full Aadhaar numbers are never collected). An Administrator reviews and approves accounts before they can receive donations.'
  },
  {
    q: 'Can I edit or cancel a donation after submitting?',
    a: 'No. Once submitted, donations cannot be edited or cancelled by the donor. However, both donor and recipient can coordinate and reschedule the pickup date/time.'
  },
  {
    q: 'Can a recipient reject a donation request?',
    a: 'No Reject action exists. Requests remain Pending until accepted by the selected recipient. A single reminder is sent after 24 hours if still pending.'
  },
  {
    q: 'Does Daan Manch charge any fee or collect money?',
    a: 'No. Daan Manch is completely free and does not support online payments, cash collection, or monetary fundraising.'
  }
];

const FAQs = () => {
  return (
    <div className="container py-5" style={{ maxWidth: '850px' }}>
      <h1 className="fw-bold mb-3">Frequently Asked Questions</h1>
      <p className="text-muted mb-4">Common questions about donating and receiving on Daan Manch.</p>

      <div className="accordion" id="dmFaqAccordion">
        {FAQ_ITEMS.map((item, idx) => (
          <div className="accordion-item mb-2 border rounded overflow-hidden" key={idx}>
            <h2 className="accordion-header">
              <button
                className={`accordion-button ${idx !== 0 ? 'collapsed' : ''}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#faq-${idx}`}
              >
                {item.q}
              </button>
            </h2>
            <div
              id={`faq-${idx}`}
              className={`accordion-collapse collapse ${idx === 0 ? 'show' : ''}`}
              data-bs-parent="#dmFaqAccordion"
            >
              <div className="accordion-body text-muted">{item.a}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;
