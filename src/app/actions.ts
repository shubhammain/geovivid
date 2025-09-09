'use server';

import { getSolutionDetails, GetSolutionDetailsInput } from '@/ai/flows/get-solution-details';
import { z } from 'zod';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function getSolutionDetailsAction(input: GetSolutionDetailsInput) {
  try {
    const data = await getSolutionDetails(input);
    return { data };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred while finding a solution.' };
  }
}

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  company: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export async function submitContactFormAction(formData: FormData) {
  const parsed = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    company: formData.get('company'),
    message: formData.get('message'),
  });

  if (!parsed.success) {
    return { success: false, error: 'Invalid form data.', fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { name, email, company, message } = parsed.data;

  try {
    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL) {
        console.error("Missing RESEND_API_KEY or CONTACT_EMAIL environment variables.");
        return { success: false, error: 'Server configuration error. Could not send email.' };
    }
    await resend.emails.send({
      from: `GeoVivid Contact Form <noreply@${process.env.RESEND_DOMAIN}>`,
      to: process.env.CONTACT_EMAIL,
      reply_to: email,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <h1>New Contact Submission</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });
    return { success: true };
  } catch (e: any) {
    console.error('Error sending email:', e);
    return { success: false, error: 'There was an error sending your message. Please try again later.' };
  }
}
