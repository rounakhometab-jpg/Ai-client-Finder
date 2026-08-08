import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      businessName = 'Local Business',
      category = 'Business',
      location = 'Local Area',
      rating = 4.5,
      developerName = 'Rounak Web Dev',
      developerWhatsApp = '7061559208',
      developerEmail = 'vrwebsitedevelopment@gmail.com',
      channel = 'whatsapp', // 'whatsapp' | 'email'
      tone = 'Professional', // 'Professional' | 'Friendly' | 'Short'
      notes = ''
    } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
      try {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build'
            }
          }
        });

        const prompt = `
You are an expert, highly polite, non-spammy B2B sales copywriter for a top web development agency.
Generate a personalized ${channel.toUpperCase()} message for reaching out to a local business owner.

CRITICAL MANDATORY RULES:
1. NEVER say "You don't have a website" or "You lack a website".
2. ALWAYS use gentle phrasing like "A website was not detected in the available business listing information".
3. Keep the tone ${tone.toLowerCase()} and courteous. Avoid sales pushiness or misleading claims.
4. Highlight value: a modern, fast, mobile-friendly website that brings more customers.
5. End with a soft call to action asking if they would like to see a quick complimentary website concept/mockup.

Context:
- Business Name: ${businessName}
- Business Type: ${category}
- Location: ${location}
- Rating: ${rating} Stars
- Developer Name: ${developerName}
- WhatsApp: ${developerWhatsApp}
- Email: ${developerEmail}
- Additional Notes: ${notes}

${channel === 'email' ? 'Return JSON with keys: "subject" and "body".' : 'Return ONLY the final plain text message formatted for WhatsApp with emojis if friendly/short.'}
`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
        });

        const generatedText = response.text || '';

        if (channel === 'email') {
          // Parse subject and body or provide structured text
          try {
            const parsed = JSON.parse(generatedText.replace(/```json|```/g, '').trim());
            return NextResponse.json({
              success: true,
              subject: parsed.subject || `Website Opportunity for ${businessName}`,
              message: parsed.body || generatedText
            });
          } catch {
            return NextResponse.json({
              success: true,
              subject: `Website Opportunity for ${businessName}`,
              message: generatedText
            });
          }
        }

        return NextResponse.json({
          success: true,
          message: generatedText
        });

      } catch (geminiError) {
        console.warn('Gemini API call failed, falling back to smart template generator:', geminiError);
      }
    }

    // Fallback template generator when AI is unavailable
    if (channel === 'whatsapp') {
      let msg = '';
      if (tone === 'Short') {
        msg = `Hello ${businessName} 👋\n\nI’m ${developerName}, a web developer. I noticed that a website was not detected in your available business listing in ${location}.\n\nI can build a modern, high-converting website for your business.\n\nInterested in seeing a quick demo concept?\n\n— ${developerName} (${developerWhatsApp})`;
      } else if (tone === 'Friendly') {
        msg = `Hello ${businessName} 👋\n\nI came across your ${category} online while searching for top businesses in ${location}! ⭐ ${rating}\n\nI’m ${developerName}, a web developer specializing in fast, mobile-ready websites for local businesses.\n\nI noticed that a website was not detected in the available listing information.\n\nWould you like to see a quick complimentary website idea for ${businessName}?\n\nThanks & Regards,\n${developerName}\nWhatsApp: ${developerWhatsApp}`;
      } else {
        msg = `Hello ${businessName},\n\nI came across your business while researching top ${category} locations in ${location}.\n\nI’m ${developerName}, a web developer. I create modern, responsive and mobile-friendly websites designed to help businesses improve their online presence.\n\nI noticed that a dedicated website was not detected in the available business listing information.\n\nWould you be interested in seeing a quick website concept for ${businessName}?\n\nRegards,\n${developerName}\nWhatsApp: ${developerWhatsApp}`;
      }

      return NextResponse.json({
        success: true,
        message: msg
      });
    } else {
      const subject = `Website Opportunity for ${businessName}`;
      const emailBody = `Hello ${businessName},

I’m ${developerName}, a freelance web developer.

I came across your business while exploring ${category} listings in ${location} and wanted to reach out regarding a potential web presence opportunity.

I create modern, responsive and mobile-friendly websites engineered to help local businesses attract more customers and showcase their services.

I noticed that a dedicated website was not detected in the available business listing information.

If you're interested, I’d be happy to prepare a quick website concept specifically tailored for ${businessName}.

Regards,

${developerName}
WhatsApp: ${developerWhatsApp}
Email: ${developerEmail}`;

      return NextResponse.json({
        success: true,
        subject,
        message: emailBody
      });
    }

  } catch (error) {
    console.error('API /api/outreach error:', error);
    return NextResponse.json(
      { success: false, error: 'Unable to generate message.' },
      { status: 500 }
    );
  }
}
