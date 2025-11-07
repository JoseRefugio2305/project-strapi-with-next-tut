import { z } from "zod";//Zod es una biblioteca para validaciones de datos y objetos

export const SigninFormSchema = z.object({

     identifier: z.string().min(3, "El username o email debe tener al menos 3 caracteres"),
     password: z.string().min(6, "El password debe tener al menos 6 caracteres").max(100, "El password no puede tener mas de 100 caracteres")

});

export const SignupFormSchema = z.object({

     username: z.string().min(3, "El username debe tener al menos 3 caracteres").max(20, "El username no puede tener mas de 20 caracteres"),
     email: z.email("El correo electronico no es valido"),
     password: z.string().min(6, "El password debe tener al menos 6 caracteres").max(100, "El password no puede tener mas de 100 caracteres"),
});

export type SigninFormValues = z.infer<typeof SigninFormSchema>;
export type SignupFormValues = z.infer<typeof SignupFormSchema>;

export type FormState = {
     success?: boolean
     message?: string;
     data?: {
          identifier?: string;
          email?: string;
          username?: string;
          password?: string;
     },
     strapiErrors?: {//En un entorno real, no es recomendable exponer los errores del servidor al cliente por temas de seguridad, pero para fines de desarrollo y debug esta bien, ademas de que tampoco es recomendable poner nombres que den pistas sobre la estructura interna del sistema, por ejemplo que se usa para validaciones como en zodErrors que indica el uso de Zos y strapiErrors que indica el uso de Strapi
          status: number;
          name: string;
          message: string;
          details?: Record<string, string[]>;
     } | null;
     zodErrors?: {
          identifier?: string[];
          email?: string[];
          username?: string[];
          password?: string[];
     } | null;
}