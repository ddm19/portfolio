import { CONTACT } from 'config/site';

export interface ContactForm {
  name: string;
  company: string;
  email: string;
  interest: string;
  message: string;
}

export const sendContact = async (form: ContactForm) => {
  const response = await fetch(CONTACT.formEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(form),
  });

  if (!response.ok) {
    throw new Error(`Contact form failed with status ${response.status}`);
  }
};
