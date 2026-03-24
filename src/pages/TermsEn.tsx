import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TermsEn() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-secondary/10">
      <Header />
      
      <main className="flex-1 container py-12" dir="ltr">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-primary hover:underline mb-6 font-['Assistant',sans-serif]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="max-w-4xl mx-auto bg-card rounded-lg shadow-sm p-8 font-['Assistant',sans-serif]">
          <h1 className="text-3xl font-bold text-primary mb-6">Terms of Use</h1>
          
          <div className="space-y-6 text-foreground/90 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">1. General</h2>
              <p>
                Welcome to the Wishful of Life Association website (NGO No. 580-767-721). The use of this website is subject to the terms of use detailed below. 
                Continued use of the website constitutes your agreement to these terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">2. Use of the Website</h2>
              <p>
                This website provides information about the association's services and allows for submission of wish fulfillment and volunteer requests. 
                Use of the website is intended for lawful purposes only, and you may not use it in a manner that could harm the website or other users.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">3. Privacy and Data Security</h2>
              <p>
                The association is committed to protecting user privacy. Personal information provided through the website will be used solely for the association's purposes 
                and will not be transferred to third parties without your consent, except where required by law.
              </p>
              <p className="mt-2">
                For more information, please see our{' '}
                <Link to="/privacy" className="text-primary hover:underline font-medium">
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">4. Intellectual Property</h2>
              <p>
                All content on the website, including text, images, graphic design, and logo, are the property of Wishful of Life Association 
                and are protected under copyright laws. No content may be copied, reproduced, or distributed without written permission from the association.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">5. Submission of Requests and Wishes</h2>
              <p>
                Submitting a request through the website does not constitute a commitment to approval or fulfillment of the wish. 
                The association reserves the right to approve or reject requests at its discretion and in accordance with its policies and available resources.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">6. Donations</h2>
              <p>
                Donations to the association are voluntary and non-refundable. The association will use donations to fulfill its objectives 
                and advance its activities, at its discretion.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">7. Limitation of Liability</h2>
              <p>
                The association is not responsible for any direct or indirect damage that may result from use of the website, 
                including damages resulting from technical failures, loss of data, or any other cause.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">8. Changes to Terms of Use</h2>
              <p>
                The association may update these terms of use from time to time. Continued use of the website after updating the terms 
                constitutes agreement to the updated terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">9. Contact</h2>
              <p>
                For questions or clarifications regarding the terms of use, you may contact us:
              </p>
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>
                  Email:{' '}
                  <a href="mailto:office@wol.org.il" className="text-primary hover:underline">
                    office@wol.org.il
                  </a>
                </li>
                <li>Phone: +972-51-558-5368</li>
                <li>Website: https://wol.org.il</li>
              </ul>
            </section>

            <section className="pt-4 border-t border-border">
              <p className="text-sm text-foreground/70">
                Last updated: November 2025
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
