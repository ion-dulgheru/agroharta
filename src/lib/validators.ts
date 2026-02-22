import z from "zod";

const phoneRegex = /^\+?[0-9]{7,15}$/;

export const signInSchema = z.object({
  telefon: z.string().regex(phoneRegex, 'Numărul de telefon este invalid'),
  password: z.string().min(6, 'Parola trebuie să aibă cel puțin 6 caractere'),
});

export const signUpSchema = z.object({
  name: z.string().min(3, 'Numele trebuie să aibă cel puțin 3 caractere').max(100),
  surname: z.string().min(3, 'Prenumele trebuie să aibă cel puțin 3 caractere').max(100),
  telefon: z.string().regex(phoneRegex, 'Numărul de telefon este invalid'),
  password: z.string().min(6, 'Parola trebuie să aibă cel puțin 6 caractere'),
  confirmPassword: z.string().min(6, 'Confirmarea parolei trebuie să aibă cel puțin 6 caractere'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Parolele nu se potrivesc',
  path: ['confirmPassword'],
});

export const updateProfileSchema = z.object({
  name: z.string().min(3, 'Numele trebuie să aibă cel puțin 3 caractere'),
  email: z.string().email('Adresa de email este invalidă').min(3, 'Email-ul trebuie să aibă cel puțin 3 caractere'),
});