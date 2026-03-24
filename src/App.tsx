import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import ChatBot from "@/components/ChatBot";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Header } from "@/components/Header";
import { NavigationBreadcrumb } from "@/components/NavigationBreadcrumb";
import { Footer } from "@/components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Volunteers from "./pages/Volunteers";
import Donate from "./pages/Donate";
import Contact from "./pages/Contact";
import MyWish from "./pages/MyWish";
import PatientInfo from "./pages/PatientInfo";
import PalliativeCare from "./pages/PalliativeCare";
import MedicalDimension from "./pages/palliative/MedicalDimension";
import Store from "./pages/Store";
import StoreProduct from "./pages/StoreProduct";
import TermsOfService from "./pages/TermsOfService";
import ShippingPolicy from "./pages/ShippingPolicy";
import StoreFAQ from "./pages/StoreFAQ";
import EmotionalDimension from "./pages/palliative/EmotionalDimension";
import SpiritualDimension from "./pages/palliative/SpiritualDimension";
import FamilyDimension from "./pages/palliative/FamilyDimension";
import LegalDimension from "./pages/palliative/LegalDimension";
import CommunityDimension from "./pages/palliative/CommunityDimension";
import CognitiveDimension from "./pages/palliative/CognitiveDimension";
import FamilyInfo from "./pages/FamilyInfo";
import Newsletter from "./pages/Newsletter";
import MomentsOfLight from "./pages/MomentsOfLight";
import MemoryJourney from "./pages/MemoryJourney";
import MyLifeInspiration from "./pages/MyLifeInspiration";
import Accessibility from "./pages/Accessibility";
import Privacy from "./pages/Privacy";
import TermsHe from "./pages/TermsHe";
import TermsEn from "./pages/TermsEn";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/AdminLogin";
import AdminMoments from "./pages/AdminMoments";
import AdminMemory from "./pages/AdminMemory";
import AdminDocuments from "./pages/AdminDocuments";
import AdminTestimonials from "./pages/AdminTestimonials";
import AdminNewsletters from "./pages/AdminNewsletters";
import StaffLogin from "./pages/StaffLogin";
import StaffDashboard from "./pages/StaffDashboard";
import AdminAmbulance from "./pages/AdminAmbulance";
import AdminAmbulanceNew from "./pages/AdminAmbulanceNew";
import AdminAmbulanceView from "./pages/AdminAmbulanceView";
import AdminAmbulanceImport from "./pages/AdminAmbulanceImport";
import AmbulanceStatusUpdate from "./pages/AmbulanceStatusUpdate";
import AdminAuditLogs from "./pages/AdminAuditLogs";
import InKindDonation from "./pages/InKindDonation";
import AdminVolunteers from "./pages/AdminVolunteers";
import AdminInKindDonations from "./pages/AdminInKindDonations";
import AdminDonors from "./pages/AdminDonors";
import AdminZapier from "./pages/AdminZapier";
import EventsManagement from "./pages/EventsManagement";
import NewEvent from "./pages/NewEvent";
import EventDetails from "./pages/EventDetails";
import FamilyFeedback from "./pages/FamilyFeedback";
import FeedbackManagement from "./pages/FeedbackManagement";
import PatientsManagement from "./pages/PatientsManagement";
import VolunteersManagement from "./pages/VolunteersManagement";
import SubmitForms from "./pages/SubmitForms";
import PowerOfAttorneyForm from "./pages/PowerOfAttorneyForm";
import DoctorApprovalForm from "./pages/DoctorApprovalForm";
import AdminDoctorApprovals from "./pages/AdminDoctorApprovals";
import AdminPWA from "./pages/AdminPWA";
import AdminResendDomains from "./pages/AdminResendDomains";
import AdminStore from "./pages/AdminStore";
import AdminPalliativeNews from "./pages/AdminPalliativeNews";
import Install from "./pages/Install";
import Index from "./pages/Index";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="flex flex-col min-h-screen w-full">
            <Header />
            <NavigationBreadcrumb />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/volunteers" element={<Volunteers />} />
                <Route path="/donate" element={<Donate />} />
                <Route path="/in-kind-donation" element={<InKindDonation />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/my-wish" element={<MyWish />} />
                <Route path="/submit-forms" element={<SubmitForms />} />
                <Route path="/power-of-attorney-form" element={<PowerOfAttorneyForm />} />
                <Route path="/doctor-approval/:token" element={<DoctorApprovalForm />} />
                <Route path="/install" element={<Install />} />
                <Route path="/patient-info" element={<PatientInfo />} />
                <Route path="/palliative-care" element={<PalliativeCare />} />
                <Route path="/palliative-care/medical" element={<MedicalDimension />} />
                <Route path="/palliative-care/emotional" element={<EmotionalDimension />} />
                <Route path="/palliative-care/spiritual" element={<SpiritualDimension />} />
                <Route path="/palliative-care/family" element={<FamilyDimension />} />
                <Route path="/palliative-care/legal" element={<LegalDimension />} />
                <Route path="/palliative-care/community" element={<CommunityDimension />} />
                <Route path="/palliative-care/cognitive" element={<CognitiveDimension />} />
                <Route path="/family-info" element={<FamilyInfo />} />
                <Route path="/newsletter" element={<Newsletter />} />
                <Route path="/moments-of-light" element={<MomentsOfLight />} />
                <Route path="/memory-journey" element={<MemoryJourney />} />
                <Route path="/my-life-inspiration" element={<MyLifeInspiration />} />
                <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms-he" element={<TermsHe />} />
          <Route path="/terms-en" element={<TermsEn />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/moments" element={<AdminMoments />} />
                <Route path="/admin/memory" element={<AdminMemory />} />
                <Route path="/admin/documents" element={<AdminDocuments />} />
                <Route path="/admin/testimonials" element={<AdminTestimonials />} />
                <Route path="/admin/newsletters" element={<AdminNewsletters />} />
          <Route path="/admin/ambulance" element={<AdminAmbulance />} />
          <Route path="/admin/ambulance/new" element={<AdminAmbulanceNew />} />
          <Route path="/admin/ambulance/import" element={<AdminAmbulanceImport />} />
          <Route path="/admin/ambulance/:id" element={<AdminAmbulanceView />} />
                <Route path="/admin/audit-logs" element={<AdminAuditLogs />} />
                <Route path="/admin/in-kind-donations" element={<AdminInKindDonations />} />
                <Route path="/admin/volunteers" element={<AdminVolunteers />} />
                <Route path="/admin/donors" element={<AdminDonors />} />
                <Route path="/admin/doctor-approvals" element={<AdminDoctorApprovals />} />
                <Route path="/admin/pwa" element={<AdminPWA />} />
                <Route path="/admin/resend-domains" element={<AdminResendDomains />} />
                <Route path="/admin/store" element={<AdminStore />} />
                <Route path="/admin/palliative-news" element={<AdminPalliativeNews />} />
                <Route path="/admin/zapier" element={<AdminZapier />} />
                <Route path="/ambulance-status/:id" element={<AmbulanceStatusUpdate />} />
                <Route path="/staff/login" element={<StaffLogin />} />
                <Route path="/staff/dashboard" element={<StaffDashboard />} />
                <Route path="/family-feedback" element={<FamilyFeedback />} />
                <Route path="/staff/feedback" element={<FeedbackManagement />} />
                <Route path="/events-management" element={<EventsManagement />} />
                <Route path="/events-management/new-event" element={<NewEvent />} />
                <Route path="/events-management/event/:id" element={<EventDetails />} />
                <Route path="/events-management/patients" element={<PatientsManagement />} />
                <Route path="/events-management/volunteers" element={<VolunteersManagement />} />
          <Route path="/terms-he" element={<TermsHe />} />
          <Route path="/terms-en" element={<TermsEn />} />
          <Route path="/store" element={<Store />} />
          <Route path="/store/product/:handle" element={<StoreProduct />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          <Route path="/store-faq" element={<StoreFAQ />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <ChatBot />
          <WhatsAppButton />
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
