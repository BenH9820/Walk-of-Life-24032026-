import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider, useLanguage } from "@/contexts/LanguageContext";
import ChatBot from "@/components/ChatBot";
import { WhatsAppButton } from "@/components/WhatsAppButton";

import { Header } from "@/components/Header";
import { NavigationBreadcrumb } from "@/components/NavigationBreadcrumb";
import { Footer } from "@/components/Footer";
import EmergencyBar from "@/components/EmergencyBar";
import SolidarityBanner from "@/components/SolidarityBanner";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Volunteers from "./pages/Volunteers";

import DonateHe from "./pages/DonateHe";
import DonateEn from "./pages/DonateEn";
import Contact from "./pages/Contact";
import MyWish from "./pages/MyWish";
import PatientInfo from "./pages/PatientInfo";
import PatientRightsHandbook from "./pages/PatientRightsHandbook";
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
import NewsletterUnsubscribe from "./pages/NewsletterUnsubscribe";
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
import AdminNewsletterImport from "./pages/AdminNewsletterImport";
import StaffLogin from "./pages/StaffLogin";
import StaffDashboard from "./pages/StaffDashboard";
import StaffPortal from "./pages/StaffPortal";
import StaffWishSubmission from "./pages/StaffWishSubmission";
import WishesManagement from "./pages/WishesManagement";
import AdminAmbulance from "./pages/AdminAmbulance";
import AdminAmbulanceNew from "./pages/AdminAmbulanceNew";
import AdminAmbulanceView from "./pages/AdminAmbulanceView";
import AdminAmbulanceEdit from "./pages/AdminAmbulanceEdit";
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
import InstitutionalFeedback from "./pages/InstitutionalFeedback";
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
import AdminRecaptcha from "./pages/AdminRecaptcha";
import AdminSalesforce from "./pages/AdminSalesforce";
import AdminInternationalDonors from "./pages/AdminInternationalDonors";
import AdminFormLinks from "./pages/AdminFormLinks";
import AdminDonationNotifications from "./pages/AdminDonationNotifications";
import AdminInstitutionalFeedback from "./pages/AdminInstitutionalFeedback";
import AdminMailMerge from "./pages/AdminMailMerge";
import AdminBulletinBoard from "./pages/AdminBulletinBoard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminBulkImport from "./pages/AdminBulkImport";
import AdminDonorTemplatesHe from "./pages/AdminDonorTemplatesHe";
import AdminVolunteerMaterials from "./pages/AdminVolunteerMaterials";
import AdminMarketingMaterials from "./pages/AdminMarketingMaterials";
import AdminVideos from "./pages/AdminVideos";
import StaffCalendar from "./pages/StaffCalendar";
import StaffTasks from "./pages/StaffTasks";
import StaffNotifications from "./pages/StaffNotifications";
import StaffReports from "./pages/StaffReports";
import StaffKPI from "./pages/StaffKPI";
import Install from "./pages/Install";
import Index from "./pages/Index";
import PublicFormAccess from "./pages/PublicFormAccess";
import ContactsManagerLayout from "./pages/contacts-manager/ContactsManagerLayout";
import ContactsList from "./pages/contacts-manager/ContactsList";
import DonorsList from "./pages/contacts-manager/DonorsList";
import ImportContacts from "./pages/contacts-manager/ImportContacts";
import ExportContacts from "./pages/contacts-manager/ExportContacts";
import ImportLogs from "./pages/contacts-manager/ImportLogs";

const queryClient = new QueryClient();

const DonateRoute = () => {
  const { language } = useLanguage();
  return <Navigate to={language === "en" ? "/donate-en" : "/donate-he"} replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="flex flex-col min-h-screen w-full">
            <Header />
            {/* EmergencyBar temporarily replaced by SolidarityBanner (includes emergency numbers) */}
            {/* <EmergencyBar /> */}
            <SolidarityBanner />
            <NavigationBreadcrumb />
            <main className="flex-1 pb-20 xl:pb-0 mt-10">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/volunteers" element={<Volunteers />} />
                <Route path="/volunteer" element={<Navigate to="/volunteers" replace />} />
                <Route path="/donate" element={<DonateRoute />} />
                <Route path="/donate-he" element={<DonateHe />} />
                <Route path="/donate-en" element={<DonateEn />} />
                <Route path="/in-kind-donation" element={<InKindDonation />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/my-wish" element={<MyWish />} />
                <Route path="/submit-forms" element={<SubmitForms />} />
                <Route path="/power-of-attorney-form" element={<PowerOfAttorneyForm />} />
                <Route path="/doctor-approval/:token" element={<DoctorApprovalForm />} />
                <Route path="/install" element={<Install />} />
                <Route path="/patient-info" element={<PatientInfo />} />
                <Route path="/patient-rights-handbook" element={<PatientRightsHandbook />} />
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
                <Route path="/newsletter/unsubscribe" element={<NewsletterUnsubscribe />} />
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
                <Route path="/admin/newsletters/import" element={<AdminNewsletterImport />} />
          <Route path="/admin/ambulance" element={<AdminAmbulance />} />
          <Route path="/admin/ambulance/new" element={<AdminAmbulanceNew />} />
          <Route path="/admin/ambulance/import" element={<AdminAmbulanceImport />} />
          <Route path="/admin/ambulance/:id" element={<AdminAmbulanceView />} />
          <Route path="/admin/ambulance/:id/edit" element={<AdminAmbulanceEdit />} />
                <Route path="/admin/audit-logs" element={<AdminAuditLogs />} />
                <Route path="/admin/recaptcha" element={<AdminRecaptcha />} />
                <Route path="/admin/in-kind-donations" element={<AdminInKindDonations />} />
                <Route path="/admin/volunteers" element={<AdminVolunteers />} />
                <Route path="/admin/donors" element={<AdminDonors />} />
                <Route path="/admin/doctor-approvals" element={<AdminDoctorApprovals />} />
                <Route path="/admin/pwa" element={<AdminPWA />} />
                <Route path="/admin/resend-domains" element={<AdminResendDomains />} />
                <Route path="/admin/store" element={<AdminStore />} />
                <Route path="/admin/palliative-news" element={<AdminPalliativeNews />} />
                <Route path="/admin/zapier" element={<AdminZapier />} />
                <Route path="/admin/salesforce" element={<AdminSalesforce />} />
                <Route path="/admin/international-donors" element={<AdminInternationalDonors />} />
                <Route path="/admin/mail-merge" element={<AdminMailMerge />} />
                <Route path="/admin/bulletin-board" element={<AdminBulletinBoard />} />
                <Route path="/admin/bulk-import" element={<AdminBulkImport />} />
                <Route path="/admin/donor-templates-he" element={<AdminDonorTemplatesHe />} />
                <Route path="/admin/volunteer-materials" element={<AdminVolunteerMaterials />} />
                <Route path="/admin/marketing-materials" element={<AdminMarketingMaterials />} />
                <Route path="/admin/videos" element={<AdminVideos />} />
                <Route path="/admin/form-links" element={<AdminFormLinks />} />
                <Route path="/admin/donation-notifications" element={<AdminDonationNotifications />} />
                <Route path="/ambulance-status/:id" element={<AmbulanceStatusUpdate />} />
                <Route path="/form/:formType/:token" element={<PublicFormAccess />} />
                <Route path="/staff/login" element={<StaffLogin />} />
                <Route path="/staff/portal" element={<StaffPortal />} />
                <Route path="/staff/wish-submission" element={<StaffWishSubmission />} />
                <Route path="/staff/wishes" element={<WishesManagement />} />
                <Route path="/staff/analytics" element={<AdminDashboard />} />
                <Route path="/staff/calendar" element={<StaffCalendar />} />
                <Route path="/staff/tasks" element={<StaffTasks />} />
                <Route path="/staff/notifications" element={<StaffNotifications />} />
                <Route path="/staff/reports" element={<StaffReports />} />
                <Route path="/staff/kpi" element={<StaffKPI />} />
                <Route path="/staff/dashboard" element={<StaffDashboard />} />
                <Route path="/family-feedback" element={<FamilyFeedback />} />
                <Route path="/institutional-feedback" element={<InstitutionalFeedback />} />
                <Route path="/admin/institutional-feedback" element={<AdminInstitutionalFeedback />} />
                <Route path="/staff/feedback" element={<FeedbackManagement />} />
                <Route path="/events-management" element={<EventsManagement />} />
                <Route path="/events-management/new-event" element={<NewEvent />} />
                <Route path="/events-management/event/:id" element={<EventDetails />} />
                <Route path="/events-management/patients" element={<PatientsManagement />} />
                <Route path="/events-management/volunteers" element={<VolunteersManagement />} />
                <Route path="/store" element={<Store />} />
          <Route path="/store/product/:handle" element={<StoreProduct />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          <Route path="/store-faq" element={<StoreFAQ />} />
          
          {/* Contacts Manager Routes */}
          <Route path="/contacts-manager" element={<ContactsManagerLayout />}>
            <Route index element={<ContactsList />} />
            <Route path="donors" element={<DonorsList />} />
            <Route path="import" element={<ImportContacts />} />
            <Route path="export" element={<ExportContacts />} />
            <Route path="logs" element={<ImportLogs />} />
          </Route>
          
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
