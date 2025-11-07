"use client"; //Esta es una directiva de Nextjs, nos ayuda a indicar que este sera un componente de cliente de React, cuando hay interaccion del usuario se tiene que usar un componente de cliente

import { actions } from "@/actions"; //Asi se importan las acciones definidas en el modulo de acciones
import Link from "next/link";
import {
   CardTitle,
   CardDescription,
   CardHeader,
   CardContent,
   CardFooter,
   Card,
} from "./card";
import { Label } from "./label";
import { Input } from "./input";
import { Button } from "./button";
import { useActionState } from "react";
import { type FormState } from "@/validations/auth";
import { FormError } from "./form-error";

const styles = {
   container: "w-full max-x-md",
   header: "space-y-1",
   title: "text-3xl font-bold text-pink-500",
   content: "space-y-4",
   fieldGroup: "space-y-2",
   footer: "flex flex-col",
   button: "w-full",
   prompt: "mt-4 text-center text-sm",
   link: "ml-2 text-pink-500 hover:underline",
};

const INITIAL_STATE: FormState = {
   success: false,
   message: undefined,
   strapiErrors: null,
   zodErrors: null,
   data: {
      username: "",
      email: "",
      password: "",
   },
};

export function SignupForm() {
   const [formState, formAction] = useActionState(
      actions.auth.registerUserAction,
      INITIAL_STATE
   ); //Hook para manejar estados de las acciones, como loading o error, retorna dos propiedades, el estado y la accion que se debe asignar al form, esto se hace para que el form pueda manejar el estado de la accion automaticamente cuando se usan acciones del servidor, asi tambien para estar concientes de la informacion que se esta manejando en el form por parte de cliente y servidor

   console.log("Form State:", formState); //Podemos ver el estado actual de la accion, por ejemplo si esta en loading o si hubo un error
   return (
      <div className={styles.container}>
         {/* Aqui le decimos que al dar submit al form ejecute la accion que le indicamos */}
         <form action={formAction}>
            <Card>
               <CardHeader className={styles.header}>
                  <CardTitle className={styles.title}>Registrate</CardTitle>
                  <CardDescription>
                     Ingresa tus credenciales para crear tu cuenta.
                  </CardDescription>
               </CardHeader>
               <CardContent className={styles.content}>
                  <div className={styles.fieldGroup}>
                     <Label htmlFor="username">Username</Label>
                     <Input
                        id="username"
                        name="username"
                        type="text"
                        placeholder="username"
                        defaultValue={formState.data?.username ?? ""}
                     />
                     <FormError error={formState.zodErrors?.username} />
                  </div>
                  <div className={styles.fieldGroup}>
                     <Label htmlFor="email">Correo Electrónico</Label>
                     {/* Haciendo uso de defaultVlaue es como conservamos la entrada de los inputs cuando se hace submit, para que esto no se reseteen */}
                     <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="name@example.com"
                        defaultValue={formState.data?.email ?? ""}
                     />
                     <FormError error={formState.zodErrors?.email} />
                  </div>
                  <div className={styles.fieldGroup}>
                     <Label htmlFor="password">Password</Label>
                     <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="password"
                        defaultValue={formState.data?.password ?? ""}
                     />
                     <FormError error={formState.zodErrors?.password} />
                  </div>
               </CardContent>
               <CardFooter className={styles.footer}>
                  <Button className={styles.button} type="submit">
                     Registrarse
                  </Button>
                  {formState.strapiErrors && (
                     <FormError error={[formState.strapiErrors?.message]} />
                  )}
               </CardFooter>
            </Card>
            <div className={styles.prompt}>
               Ya tienes una cuenta?
               <Link href="signin" className={styles.link}>
                  Inicia Sesion
               </Link>
            </div>
         </form>
      </div>
   );
}
