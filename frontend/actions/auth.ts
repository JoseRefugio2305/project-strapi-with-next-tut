"use server";//Con esta directiva decimos que este archivo es un modulo de servidor en Nextjs 13 y posteriores
//Al indicarse que es un modulo de servidor, todas las funciones definidas aqui seran funciones de servidor por defecto, lo que quiere decir que por ejemplo si agregamos un console log este se ejecutara en el servidor y no en el cliente, no aparecera en la consola de las herramientas de desarrollador sino que en la terminal donde corre el servidor de desarrollo de Nextjs
import { registerUserService } from "@/lib/strapi";
import { FormState, SignupFormSchema } from "@/validations/auth";
import { z } from "zod";
import { cookies } from "next/headers";//Guardar token jwt en cookies
import { redirect } from "next/navigation";//Redirigir al usuario despues del registro


const cookieConfig = {
     maxAge: 60 * 60 * 24 * 7,//1 semana
     httpOnly: true,//Para que solo sea accesible desde el servidor
     secure: process.env.NODE_ENV === "production",//Sera segura si se esta en produccion
     path: "/",
     domain: process.env.HOST ?? "localhost",

}
//Las funciones de actions deberan ser asincronas para poder manejar operaciones de E/S como llamadas a bases de datos o APIs
export async function registerUserAction(prevState: FormState, formData: FormData): Promise<FormState> {

     const fields = {
          username: formData.get("username") as string,
          email: formData.get("email") as string,
          password: formData.get("password") as string,
     }

     const validateFields = SignupFormSchema.safeParse(fields);//Vlidamos los datos que se reciben, usamos el safeParse para que no lance excepcion en caso de error sino que retorne un objeto con la informacion del error  

     if (!validateFields.success) {
          const flattenedErrors = z.flattenError(validateFields.error);//En caso de no pasar alguna de las validaciones aplanamos los errores para mostrarlos de forma mas sencilla
          return {
               success: false,
               message: "Errores de validacion en el formulario",
               strapiErrors: null,
               zodErrors: flattenedErrors.fieldErrors,
               data: fields
          }
     }

     const response = await registerUserService(validateFields.data);//Si los datos son validos procedemos a registrar el usuario

     if (!response || response?.error) {
          return {
               success: false,
               message: "Errores de registro del usuario",
               strapiErrors: response?.error,
               zodErrors: null,
               data: fields
          }
     }
     // console.log("Usuario registrado exitosamente:", response);
     // return {
     //      success: true,
     //      message: "Registro exitoso",
     //      strapiErrors: null,
     //      zodErrors: null,
     //      data: fields
     // }

     const cookieStore = await cookies();
     cookieStore.set('jwt', response.jwt, cookieConfig);//Guardamos el token jwt en una cookie para mantener la sesion del usuario y pasamos las configuraciones definidas arriba
     redirect('/dashboard');//Redirigimos al usuario al dashboard despues del registro exitoso
}
