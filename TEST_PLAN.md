# Hydrant 2.O Website Test Plan

## Pre-Deployment Testing Checklist

### Mobile Responsiveness
- [ ] Test on Android devices (Pixel/OnePlus)
- [ ] Test on iOS devices (iPhone SE/13/14/15)
- [ ] Verify layout on screen widths: 360px, 375px, 412px
- [ ] Check touch targets are ≥ 44px

### Performance Testing
- [ ] Lighthouse performance score ≥ 90
- [ ] First Contentful Paint < 1s on 4G
- [ ] Critical CSS < 20KB
- [ ] Test on slow 3G and 4G networks

### Functionality Testing
- [ ] Download buttons open correct store based on device
- [ ] Navigation links scroll to correct sections
- [ ] Page refresh works with nav parameters
- [ ] Download bar persists at bottom on mobile
- [ ] Download bar moves to side on desktop

### Accessibility Testing
- [ ] WCAG AA compliance
- [ ] Proper color contrast ratios
- [ ] Font sizes readable on small screens
- [ ] Keyboard navigation support

### SEO Verification
- [ ] Meta tags present and correct
- [ ] Structured data valid (Organization, LocalBusiness, FAQPage)
- [ ] og:image and twitter:card tags working
- [ ] Sitemap.xml generated

### Install Flow Testing
- [ ] Google Play store links open with UTM parameters
- [ ] App Store links open with UTM parameters
- [ ] QR codes scan correctly
- [ ] Firebase dynamic links working for attribution

### Legal & Compliance
- [ ] Terms of Service link working
- [ ] Privacy Policy link working
- [ ] FAQ link working
- [ ] Compliance note visible in footer

## Post-Deployment Validation

### Analytics Setup
- [ ] Google Analytics 4 tracking verified
- [ ] Firebase Analytics events firing
- [ ] Hotjar (if implemented) recording sessions

### Monitoring
- [ ] Error tracking configured
- [ ] Performance monitoring active
- [ ] Uptime monitoring in place

### Device Testing Matrix

| Device | OS | Browser | Status |
|--------|----|---------|--------|
| iPhone SE | iOS 15+ | Safari |  |
| iPhone 13 | iOS 15+ | Safari |  |
| iPhone 14 | iOS 16+ | Safari |  |
| iPhone 15 | iOS 17+ | Safari |  |
| Pixel 4 | Android 12+ | Chrome |  |
| OnePlus 9 | Android 12+ | Chrome |  |

### Network Conditions Testing

| Network | Target FCP | Actual FCP | Pass/Fail |
|---------|------------|------------|-----------|
| 4G | < 1s |  |  |
| 3G | < 3s |  |  |

### UTM Campaign Tracking

| Platform | URL | Parameter Verification | Pass/Fail |
|----------|-----|----------------------|-----------|
| Google Play |  | utm_source, utm_medium, utm_campaign |  |
| App Store |  | mt, pt, ct, at (if applicable) |  |

## Reporting

- [ ] Generate Lighthouse report
- [ ] Document any issues found
- [ ] Create tickets for post-launch improvements
- [ ] Share results with stakeholders