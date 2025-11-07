"use client"; //Esta es una directiva de Nextjs, nos ayuda a indicar que este sera un componente de cliente de React, cuando hay interaccion del usuario se tiene que usar un componente de cliente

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

export function SigninForm() {
   return (
      <div className={styles.container}>
         <form>
            <Card>
               <CardHeader className={styles.header}>
                  <CardTitle className={styles.title}>Iniciar Sesión</CardTitle>
                  <CardDescription>
                     Ingresa tus credenciales para acceder a tu cuenta.
                  </CardDescription>
               </CardHeader>
               <CardContent className={styles.content}>
                  <div className={styles.fieldGroup}>
                     <Label htmlFor="identifier">Correo Electrónico</Label>
                     <Input
                        id="identifier"
                        name="identifier"
                        type="text"
                        placeholder="username o email"
                     />
                  </div>
                  <div className={styles.fieldGroup}>
                     <Label htmlFor="password">Password</Label>
                     <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="password"
                     />
                  </div>
               </CardContent>
               <CardFooter className={styles.footer}>
                  <Button className={styles.button} type="submit">
                     Iniciar Sesión
                  </Button>
               </CardFooter>
            </Card>
            <div className={styles.prompt}>
               No tienes una cuenta?
               <Link href="signup" className={styles.link}>
                  Regístrate
               </Link>
            </div>
         </form>
      </div>
   );
}
