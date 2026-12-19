import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You | DigiGrow Sherine",
  description: "Your free DigiGrow Sherine consultation request has been received. Contact us on WhatsApp to plan your one-to-one call.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: false },
};

const whatsappMessage = "Hi, I just submitted the form for the Free Digital Marketing Consultation. I'd like to know the next steps.";
const whatsappUrl = `https://wa.me/9779747811193?text=${encodeURIComponent(whatsappMessage)}`;
const youtubeVideoId = "bLEecSFYm7I";

export default function ThankYouPage() {
  return (
    <main className="thank-you-page">
      <header className="site-header">
        <div className="site-header-inner">
          <a href="/" aria-label="DigiGrow Sherine home"><img src="/logo.svg" alt="DigiGrow Sherine" width={2014} height={781} className="brand-logo" /></a>
          <a className="back-link" href="/"><ArrowLeft size={16} /> Back to landing page</a>
        </div>
      </header>
      <div className="thank-you-shell">
        <div className="thank-you-grid">
          <div className="thank-you-copy">
            <span className="confirmation-mark" aria-hidden="true"><Check size={22} strokeWidth={3} /></span>
            <p className="section-label">REQUEST RECEIVED</p>
            <h1><span>Congratulations!</span><span>You&apos;re one step closer.</span></h1>
            <p className="thank-you-lead">Thank you for taking the first step to grow your business online.</p>
            <div className="booking-next-step">
              <p>Thank you! Your next step is to choose a time for your free consultation.</p>
              <a className="primary-button calendly-button" href="https://calendly.com/hello-digigrowsherine/free-digital-marketing-consultation" target="_blank" rel="noopener noreferrer">
                Choose Your Time <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="video-wrap">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?rel=0`}
              title="DigiGrow Sherine welcome video"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <a className="whatsapp-button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} />
            <span className="whatsapp-button-copy">
              <strong>Message Us on WhatsApp</strong>
              <small>+977 9747811193</small>
            </span>
          </a>
        </div>
      </div>
    </main>
  );
}
