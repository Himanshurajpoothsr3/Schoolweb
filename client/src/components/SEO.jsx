import React, { useEffect } from 'react';
import { useSettings } from '../context/SettingsContext';

/**
 * SEO metadata manager component
 * Updates document headers, meta tags, and structured JSON-LD data
 */
export default function SEO({ title, description, schemaType = 'EducationalOrganization' }) {
  const { settings } = useSettings();

  const schoolName = settings?.schoolName || 'Oakridge International School';
  const schoolAddress = settings?.address || '';
  const schoolPhone = settings?.phone || '';
  const schoolEmail = settings?.email || '';
  const logoUrl = settings?.logoUrl || '';

  const pageTitle = title 
    ? `${title} | ${schoolName}` 
    : `${schoolName} – Excellence in Education`;

  const pageDesc = description || settings?.aboutUs || 'Welcome to our premium school offering world-class co-educational learning systems.';

  useEffect(() => {
    // 1. Update Title
    document.title = pageTitle;

    // 2. Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = pageDesc;

    // 3. Open Graph Title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.content = pageTitle;

    // 4. Open Graph Description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.content = pageDesc;

    // 5. Open Graph Image
    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.head.appendChild(ogImage);
    }
    ogImage.content = logoUrl || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800';

    // 6. JSON-LD Structured Data
    let scriptJsonLd = document.getElementById('jsonld-seo-schema');
    if (!scriptJsonLd) {
      scriptJsonLd = document.createElement('script');
      scriptJsonLd.type = 'application/ld+json';
      scriptJsonLd.id = 'jsonld-seo-schema';
      document.head.appendChild(scriptJsonLd);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': schemaType,
      'name': schoolName,
      'url': window.location.origin,
      'logo': logoUrl || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800',
      'contactPoint': {
        '@type': 'ContactPoint',
        'telephone': schoolPhone,
        'contactType': 'admissions office',
        'email': schoolEmail
      },
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': schoolAddress
      }
    };

    scriptJsonLd.text = JSON.stringify(structuredData);

    return () => {
      // Optional cleanup if needed
    };
  }, [pageTitle, pageDesc, schoolName, schoolAddress, schoolPhone, schoolEmail, logoUrl, schemaType]);

  return null; // Side-effect only component
}
