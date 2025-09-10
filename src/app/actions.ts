'use server';

import { getSolutionDetails, GetSolutionDetailsInput } from '@/ai/flows/get-solution-details';
import { getGisData, GetGisDataInput } from '@/ai/flows/get-gis-data';
import { getVectorData, GetVectorDataInput } from '@/ai/flows/get-vector-data';
import { getCities, GetCitiesInput } from '@/ai/flows/get-cities';
import { z } from 'zod';
import { Resend } from 'resend';

// NOTE: The Resend client is initialized conditionally inside the action.

export async function getSolutionDetailsAction(input: GetSolutionDetailsInput) {
  try {
    const data = await getSolutionDetails(input);
    return { data };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred while find a solution.' };
  }
}

export async function getGisDataAction(input: GetGisDataInput) {
    try {
      const data = await getGisData(input);
      return { data };
    } catch (e: any) {
      console.error(e);
      return { error: e.message || 'An unknown error occurred while fetching GIS data.' };
    }
}

export async function getVectorDataAction(input: GetVectorDataInput) {
    try {
        const data = await getVectorData(input);
        return { data };
    } catch (e: any)
    {
        console.error(e);
        return { error: e.message || 'An unknown error occurred while fetching the data.' };
    }
}

export async function getCitiesAction(input: GetCitiesInput) {
    try {
        const data = await getCities(input);
        return { data };
    } catch (e: any)
    {
        console.error(e);
        return { error: e.message || 'An unknown error occurred while fetching cities.' };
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
  
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL || !process.env.RESEND_DOMAIN) {
      console.error("Missing Resend environment variables. Please set RESEND_API_KEY, CONTACT_EMAIL, and RESEND_DOMAIN.");
      return { success: false, error: 'Server configuration error. Could not send email.' };
  }

  const { name, email, company, message } = parsed.data;
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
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
