"use server";

import { isRedirectError } from "next/dist/client/components/redirect-error";
import { auth, signIn, signOut } from "../../auth";
import { hashSync, compareSync } from "bcrypt-ts-edge";
import { prisma } from "../db";
import { signInSchema, signUpSchema } from "../validators";
import { ZodError } from "zod";

export async function signInWithCredentials(
  prevState: unknown,
  formData: FormData
) {
  try {
    const user = signInSchema.parse({
      telefon: formData.get("telefon"),
      password: formData.get("password"),
    });
    const callbackUrl = (formData.get("callbackUrl") as string) || "/";

    await signIn("credentials", {
      ...user,
      redirectTo: callbackUrl,
    });

    return { success: true, message: "Autentificare reușită" };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    console.error("Sign-in error:", error);
    return { success: false, message: "Telefon sau parolă incorectă" };
  }
}


export async function signUpUser(prevState: unknown, formData: FormData) {
  try {
    const user = signUpSchema.parse({
      name: formData.get("name"),
      surname: formData.get("surname"),
      telefon: formData.get("telefon"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    const existingUser = await prisma.user.findUnique({
      where: { telefon: user.telefon },
    });

    if (existingUser) {
      return {
        success: false,
        message: "Acest număr de telefon este deja înregistrat",
      };
    }

    const hashedPassword = hashSync(user.password, 10);

    await prisma.user.create({
      data: {
        name: user.name,
        surname: user.surname,
        telefon: user.telefon,
        password: hashedPassword,
      },
    });

    const callbackUrl = (formData.get("callbackUrl") as string) || "/";

    await signIn("credentials", {
      telefon: user.telefon,
      password: user.password,
      redirectTo: callbackUrl,
    });

    return { success: true, message: "Înregistrare reușită" };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    console.error("Sign-up error:", error);

    if (error instanceof ZodError) {
      return { success: false, message: error.issues[0].message };
    }

    return { success: false, message: "Înregistrare eșuată. Încearcă din nou." };
  }
}

export async function getUserById(userId: string) {
  const user = await prisma.user.findFirst({
    where: { id: userId },
  });
  if (!user) {
    throw new Error("Utilizatorul nu a fost găsit");
  }
  return user;
}

export async function updateProfile(user: { name: string; image?: string | null }) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, message: "Nu ești autentificat" };
    }

    await prisma.user.update({
      where: {
        id: session.user.id,
      },
      data: {
        name: user.name,
        ...(user.image !== undefined && { image: user.image }),
      },
    });

    return {
      success: true,
      message: "Profil actualizat cu succes",
    };
  } catch (error) {
    console.error("Update profile error:", error);
    return { success: false, message: "Actualizarea profilului a eșuat. Încearcă din nou." };
  }
}

export async function changePassword(formData: FormData) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, message: "Nu ești autentificat" };
    }

    const currentPassword = formData.get("currentPassword") as string;
    const newPassword = formData.get("newPassword") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return { success: false, message: "Toate câmpurile sunt obligatorii" };
    }

    if (newPassword !== confirmPassword) {
      return { success: false, message: "Parolele noi nu coincid" };
    }

    if (newPassword.length < 6) {
      return { success: false, message: "Parola trebuie să aibă cel puțin 6 caractere" };
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user?.password) {
      return { success: false, message: "Utilizatorul nu a fost găsit" };
    }

    const isPasswordValid = compareSync(currentPassword, user.password);

    if (!isPasswordValid) {
      return { success: false, message: "Parola curentă este incorectă" };
    }

    const hashedPassword = hashSync(newPassword, 10);

    await prisma.user.update({
      where: { id: session.user.id },
      data: { password: hashedPassword },
    });

    return {
      success: true,
      message: "Parola a fost schimbată cu succes",
    };
  } catch (error) {
    console.error("Change password error:", error);
    return { success: false, message: "Schimbarea parolei a eșuat. Încearcă din nou." };
  }
}