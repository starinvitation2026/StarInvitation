/**
 * ============================================================================
 * EDITABLE CAMPAIGN & BUSINESS CONFIGURATION
 * Update the placeholders below before launching your Google Ads campaigns.
 * ============================================================================
 */

export const SITE_CONFIG = {
  brandName: 'StarInvitation',

  /**
   * WhatsApp Business Phone Number (Country code + 10-digit number, NO '+' or spaces)
   */
  whatsappNumber: '918858297967',

  /**
   * Display email shown quietly in the footer
   */
  contactEmail: 'hello@starinvitation.in',

  /**
   * Default pre-filled message for the Header & Floating WhatsApp buttons
   */
  floatingWhatsAppMessage:
    'Hi StarInvitation, I saw your ad and want a demo for a Digital Wedding Invitation Video.',

  /**
   * Google Ads Conversion Tracking ID & Label
   * Paste your live values from Google Ads -> Tools -> Conversions
   * Example: 'AW-123456789/AbC-D_efG-h12_34-567'
   */
  googleAdsConversionSendTo: 'AW-XXXXXXXXXX/XXXXXXXXXXXXXXXX',

  /**
   * Make.com Webhook URL for lead capture forwarding
   */
  leadWebhookUrl: 'https://hook.us2.make.com/eanjhkmnpmgndorwkc78aapwtrxvt17x',

  /**
   * Editable Starting Prices (INR)
   * Update these amounts anytime to adjust the Pricing section.
   */
  startingPrices: {
    singleInvite: '₹999',
    standardEvents: '₹2,499',
    royalFullSuite: '₹4,999',
  },
} as const;
