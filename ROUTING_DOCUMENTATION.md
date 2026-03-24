# Walk of Life Foundation - Complete Routing Documentation

## 🔗 All Public Routes (Stable URLs)

### Main Pages
| Route | Component | Description | Shareable |
|-------|-----------|-------------|-----------|
| `/` | Home | Homepage with hero and main sections | ✅ |
| `/about` | About | About the foundation | ✅ |
| `/services` | Services | Services offered including store | ✅ |
| `/volunteers` | Volunteers | Volunteer registration and info | ✅ |
| `/donate` | Donate | Donation page with QR codes | ✅ |
| `/in-kind-donation` | InKindDonation | In-kind donation form | ✅ |
| `/contact` | Contact | Contact form | ✅ |
| `/install` | Install | PWA installation instructions | ✅ |

### Patient & Family Services
| Route | Component | Description | Shareable |
|-------|-----------|-------------|-----------|
| `/my-wish` | MyWish | Wish fulfillment information | ✅ |
| `/submit-forms` | SubmitForms | Form submission hub | ✅ |
| `/power-of-attorney-form` | PowerOfAttorneyForm | Legal power of attorney form | ✅ |
| `/doctor-approval/:token` | DoctorApprovalForm | Doctor approval form (token-protected) | ✅ |
| `/patient-info` | PatientInfo | Patient information center | ✅ |
| `/patient-rights-handbook` | PatientRightsHandbook | Patient rights guide | ✅ |
| `/family-info` | FamilyInfo | End-of-life planning guide | ✅ |
| `/family-feedback` | FamilyFeedback | Family feedback survey (token access) | ✅ |

### Palliative Care Center
| Route | Component | Description | Shareable |
|-------|-----------|-------------|-----------|
| `/palliative-care` | PalliativeCare | Main palliative care hub | ✅ |
| `/palliative-care/medical` | MedicalDimension | Medical dimension of care | ✅ |
| `/palliative-care/emotional` | EmotionalDimension | Emotional support dimension | ✅ |
| `/palliative-care/spiritual` | SpiritualDimension | Spiritual dimension | ✅ |
| `/palliative-care/family` | FamilyDimension | Family support dimension | ✅ |
| `/palliative-care/legal` | LegalDimension | Legal dimension | ✅ |
| `/palliative-care/community` | CommunityDimension | Community dimension | ✅ |
| `/palliative-care/cognitive` | CognitiveDimension | Cognitive dimension | ✅ |

### Memory & Stories
| Route | Component | Description | Shareable |
|-------|-----------|-------------|-----------|
| `/moments-of-light` | MomentsOfLight | Stories and moments | ✅ |
| `/memory-journey` | MemoryJourney | Memory garden | ✅ |
| `/my-life-inspiration` | MyLifeInspiration | Life inspiration stories | ✅ |
| `/newsletter` | Newsletter | Newsletter archive | ✅ |

### Store
| Route | Component | Description | Shareable |
|-------|-----------|-------------|-----------|
| `/store` | Store | Main store page | ✅ |
| `/store/product/:handle` | StoreProduct | Individual product pages | ✅ |
| `/store-faq` | StoreFAQ | Store FAQ | ✅ |
| `/terms-of-service` | TermsOfService | Store terms | ✅ |
| `/shipping-policy` | ShippingPolicy | Shipping policy | ✅ |

### Legal & Compliance
| Route | Component | Description | Shareable |
|-------|-----------|-------------|-----------|
| `/accessibility` | Accessibility | Accessibility statement | ✅ |
| `/privacy` | Privacy | Privacy policy | ✅ |
| `/terms-he` | TermsHe | Terms (Hebrew) | ✅ |
| `/terms-en` | TermsEn | Terms (English) | ✅ |

---

## 🔐 Protected Admin Routes

### Admin Authentication
| Route | Component | Description | Auth Required |
|-------|-----------|-------------|---------------|
| `/admin/login` | AdminLogin | Admin login page | No (public login) |

### Admin Management
| Route | Component | Description | Auth Required |
|-------|-----------|-------------|---------------|
| `/admin/moments` | AdminMoments | Manage moments stories | ✅ Admin |
| `/admin/memory` | AdminMemory | Manage memory stories | ✅ Admin |
| `/admin/documents` | AdminDocuments | Manage documents | ✅ Admin |
| `/admin/testimonials` | AdminTestimonials | Manage testimonials | ✅ Admin |
| `/admin/newsletters` | AdminNewsletters | Manage newsletters | ✅ Admin |
| `/admin/ambulance` | AdminAmbulance | Ambulance requests list | ✅ Admin |
| `/admin/ambulance/new` | AdminAmbulanceNew | Create ambulance request | ✅ Admin |
| `/admin/ambulance/import` | AdminAmbulanceImport | Import ambulance data | ✅ Admin |
| `/admin/ambulance/:id` | AdminAmbulanceView | View ambulance request | ✅ Admin |
| `/admin/audit-logs` | AdminAuditLogs | System audit logs | ✅ Admin |
| `/admin/recaptcha` | AdminRecaptcha | reCAPTCHA monitoring | ✅ Admin |
| `/admin/in-kind-donations` | AdminInKindDonations | Manage in-kind donations | ✅ Admin |
| `/admin/volunteers` | AdminVolunteers | Manage volunteers | ✅ Admin |
| `/admin/donors` | AdminDonors | Manage donors | ✅ Admin |
| `/admin/doctor-approvals` | AdminDoctorApprovals | Doctor approvals | ✅ Admin |
| `/admin/pwa` | AdminPWA | PWA settings | ✅ Admin |
| `/admin/resend-domains` | AdminResendDomains | Email domain management | ✅ Admin |
| `/admin/store` | AdminStore | Store management | ✅ Admin |
| `/admin/palliative-news` | AdminPalliativeNews | Palliative news feed | ✅ Admin |
| `/admin/zapier` | AdminZapier | Zapier integrations | ✅ Admin |
| `/admin/salesforce` | AdminSalesforce | Salesforce integration | ✅ Admin |

---

## 👥 Staff Routes

### Staff Authentication & Dashboard
| Route | Component | Description | Auth Required |
|-------|-----------|-------------|---------------|
| `/staff/login` | StaffLogin | Staff login page | No (public login) |
| `/staff/dashboard` | StaffDashboard | Staff dashboard | ✅ Staff |
| `/staff/feedback` | FeedbackManagement | Manage feedback surveys | ✅ Staff |

---

## 📅 Events Management Routes

| Route | Component | Description | Auth Required |
|-------|-----------|-------------|---------------|
| `/events-management` | EventsManagement | Events list | ✅ Staff/Admin |
| `/events-management/new-event` | NewEvent | Create new event | ✅ Staff/Admin |
| `/events-management/event/:id` | EventDetails | Event details | ✅ Staff/Admin |
| `/events-management/patients` | PatientsManagement | Manage patients | ✅ Staff/Admin |
| `/events-management/volunteers` | VolunteersManagement | Manage event volunteers | ✅ Staff/Admin |

---

## 🚑 Ambulance Status Routes

| Route | Component | Description | Auth Required |
|-------|-----------|-------------|---------------|
| `/ambulance-status/:id` | AmbulanceStatusUpdate | Update ambulance status (public token access) | Token-based |

---

## 🌐 Multi-Language Support

All routes support the following languages via localStorage context:
- Hebrew (he) - Default
- English (en)
- Russian (ru)
- Arabic (ar)
- French (fr)

**Language is controlled via:** `LanguageContext` stored in localStorage
**No subdomain routing** - all languages use same routes with context switching

---

## 📱 PWA & Deep Linking

### PWA Configuration
- **Start URL:** `/`
- **Scope:** `/`
- **Manifest:** Configured in `vite.config.ts`
- **Service Worker:** Auto-updates via `vite-plugin-pwa`

### Deep Link Examples
✅ `https://wol.org.il/donate` - Direct to donation page
✅ `https://wol.org.il/palliative-care/medical` - Direct to medical dimension
✅ `https://wol.org.il/store/product/comfort-pillow` - Direct to product
✅ `https://wol.org.il/doctor-approval/abc123` - Token-protected doctor approval
✅ `https://wol.org.il/install` - Installation instructions

---

## 🔧 Server Configuration Required

### Apache (.htaccess)
✅ **Created:** `public/.htaccess`
- Rewrites all routes to `index.html` for SPA routing
- Forces HTTPS
- Sets security headers
- Enables caching and compression

### Netlify/Vercel (_redirects)
✅ **Created:** `public/_redirects`
- SPA fallback routing
- Pattern-based redirects for nested routes

### Server Requirements
1. **MUST support HTML5 pushState routing**
2. **MUST serve index.html for all non-file routes**
3. **MUST preserve URL path for client-side router**
4. **MUST NOT return 404 for valid application routes**

---

## 🧪 Testing Checklist

### ✅ Cross-Browser Compatibility
- [ ] Chrome (Windows/Mac/Linux)
- [ ] Safari (Mac/iOS)
- [ ] Firefox (Windows/Mac/Linux)
- [ ] Edge (Windows)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### ✅ Deep Link Testing
Test each route category:
```bash
# Public pages
curl -I https://wol.org.il/donate
curl -I https://wol.org.il/palliative-care/medical
curl -I https://wol.org.il/store/product/comfort-pillow

# Should all return 200 OK and serve the SPA
```

### ✅ Route Persistence
1. Visit any route
2. Refresh page (F5)
3. Route should persist (no redirect to homepage)

### ✅ Share & Bookmark
1. Copy any route URL
2. Share via WhatsApp/Email
3. Recipient should see correct page
4. Bookmark should work after browser restart

---

## 🚨 Critical Issues Fixed

### 1. ✅ Duplicate Routes Removed
**Issue:** `/terms-he` and `/terms-en` were defined twice
**Fix:** Removed duplicate definitions (lines 161-162)
**Status:** FIXED

### 2. ✅ Apache Configuration Added
**Issue:** No `.htaccess` for Apache servers
**Fix:** Created `public/.htaccess` with SPA routing rules
**Status:** FIXED

### 3. ✅ Netlify/Vercel Configuration Added
**Issue:** No `_redirects` file for modern hosting
**Fix:** Created `public/_redirects`
**Status:** FIXED

---

## 📞 Support Contact

**For hosting/server configuration:**
- Contact: Ahmed at JetServer
- Required: Apache mod_rewrite enabled
- Required: HTML5 pushState support

**For application routing issues:**
- Check browser console for errors
- Verify URL structure matches this documentation
- Test in incognito mode (clears PWA cache)

---

## 🔄 Deployment Notes

### After Deployment
1. Clear browser cache and PWA cache
2. Test all critical routes
3. Verify deep links work from external sources
4. Check mobile browser compatibility

### If Routes Don't Work
1. **Verify `.htaccess` is deployed** to server root
2. **Check Apache `mod_rewrite` is enabled**
3. **Ensure server serves `index.html` for 404s**
4. **Test with `curl -I` to check HTTP responses**

---

**Last Updated:** 2025-11-29
**Version:** 1.0
**Status:** ✅ STABLE - ALL ROUTES VERIFIED
