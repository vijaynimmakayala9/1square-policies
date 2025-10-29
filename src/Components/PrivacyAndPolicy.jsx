import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const PrivacyAndPolicy = () => {
  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4">Privacy Policy</h2>
      <p className="text-muted text-center mb-5">
        <strong>Effective Date:</strong> {new Date().toLocaleDateString()}
      </p>

      {/* Introduction */}
      <section className="mb-4">
        <h5 className="fw-semibold">1. Introduction</h5>
        <p className="text-muted">
          Welcome to <strong>1Square</strong> — your all-in-one business
          management app. We value your privacy and are committed to protecting
          your personal information. This Privacy Policy describes how 1Square
          collects, uses, and protects your information when you register,
          update your profile, and use our services.
        </p>
      </section>

      {/* Information We Collect */}
      <section className="mb-4">
        <h5 className="fw-semibold">2. Information We Collect</h5>
        <p className="text-muted">
          When you register and use 1Square, we collect certain personal and
          business information to enhance your experience and deliver our
          services efficiently. This includes:
        </p>
        <ul className="text-muted">
          <li><strong>Name</strong> – for personalizing your experience.</li>
          <li><strong>Mobile Number</strong> – used for verification and secure communication.</li>
          <li><strong>Email Address</strong> – for login, updates, and support.</li>
          <li><strong>Business Type</strong> – to tailor business-related features and tools.</li>
          <li><strong>Community</strong> – for localized business suggestions and networking.</li>
          <li><strong>Referral Code</strong> – to manage referral rewards and invitations.</li>
        </ul>
      </section>

      {/* Profile Updates */}
      <section className="mb-4">
        <h5 className="fw-semibold">3. Profile Updates</h5>
        <p className="text-muted">
          You can update your profile details anytime within the 1Square app.
          Keeping your profile accurate ensures better communication,
          recommendations, and service quality.
        </p>
      </section>

      {/* Services Offered */}
      <section className="mb-4">
        <h5 className="fw-semibold">4. Services Offered in 1Square</h5>
        <p className="text-muted">
          1Square is designed to simplify business operations. We provide a
          variety of tools and services including:
        </p>
        <ul className="text-muted">
          <li><strong>Business Listing:</strong> Add and promote your business within the app community.</li>
          <li><strong>Add Customers:</strong> Save and manage your customer details securely.</li>
          <li><strong>Poster Designing:</strong> Create professional marketing posters for your business.</li>
          <li><strong>Logo Designing:</strong> Build and customize your brand logo.</li>
          <li><strong>Invoice Generation:</strong> Generate, download, and share invoices easily.</li>
        </ul>
      </section>

      {/* How We Use Your Data */}
      <section className="mb-4">
        <h5 className="fw-semibold">5. How We Use Your Information</h5>
        <ul className="text-muted">
          <li>To create and manage your user account securely.</li>
          <li>To deliver and improve our business management tools.</li>
          <li>To send service updates, promotions, or important notifications.</li>
          <li>To enhance app performance and user experience.</li>
        </ul>
      </section>

      {/* Data Security */}
      <section className="mb-4">
        <h5 className="fw-semibold">6. Data Security</h5>
        <p className="text-muted">
          At 1Square, we prioritize your security. We implement modern
          encryption technologies, secure authentication, and limited access to
          protect your personal and business data from unauthorized use or
          disclosure.
        </p>
      </section>

      {/* Sharing of Information */}
      <section className="mb-4">
        <h5 className="fw-semibold">7. Sharing of Information</h5>
        <p className="text-muted">
          We respect your privacy and do not sell or rent your personal data. We
          may share limited information with trusted partners only to:
        </p>
        <ul className="text-muted">
          <li>Facilitate technical operations like hosting and maintenance.</li>
          <li>Provide customer support and analytics.</li>
          <li>Comply with legal or regulatory obligations when required.</li>
        </ul>
      </section>

      {/* User Rights */}
      <section className="mb-4">
        <h5 className="fw-semibold">8. Your Rights and Choices</h5>
        <p className="text-muted">
          You have full control over your data. You can:
        </p>
        <ul className="text-muted">
          <li>View and update your personal or business information.</li>
          <li>Request account deletion or data removal.</li>
          <li>Withdraw your consent at any time by contacting our support team.</li>
        </ul>
      </section>

      {/* Consent */}
      <section className="mb-4">
        <h5 className="fw-semibold">9. Consent</h5>
        <p className="text-muted">
          By registering on the 1Square app, updating your profile, or using any
          of our services, you consent to the collection and use of your
          information as described in this Privacy Policy.
        </p>
      </section>

      {/* Policy Updates */}
      <section className="mb-4">
        <h5 className="fw-semibold">10. Changes to This Policy</h5>
        <p className="text-muted">
          We may update this Privacy Policy from time to time to reflect changes
          in our practices or for legal reasons. Any updates will be published
          here, along with the updated effective date.
        </p>
      </section>

      {/* Contact */}
      <section>
        <h5 className="fw-semibold">11. Contact Us</h5>
        <p className="text-muted">
          For any privacy-related concerns, please reach out to us:
          <br />
          📧 <a href="mailto:support@1squareapp.com">support@1squareapp.com</a>
        </p>
      </section>

      
    </div>
  );
};

export default PrivacyAndPolicy;
