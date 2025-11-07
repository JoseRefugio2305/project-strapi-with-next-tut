//Los proxis en NextJS 16 se usan para interceptar peticiones, son similares a los middlewares,
//  si no se configura esto se activa en todas las rutas, inclusive en aquellas rutas de archivos estaticos como imagenes o fuentes, que en este caso se traen de strapi, por lo que se recomienda configurar las rutas protegidas para que solo se active en las rutas que se desean proteger

import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { STRAPI_BASE_URL } from "./lib/strapi";

const protectedRoutes = ["/dashboard"];//Rutas que requieren autenticacion

function checkIsProtectedRoute(path: string) {
     return protectedRoutes.includes(path);
}

export async function proxy(request: NextRequest) {
     const current = request.nextUrl.pathname;
     const isProtectedRoute = checkIsProtectedRoute(current);
     if (!isProtectedRoute) {
          return NextResponse.next();//Si no es una ruta protegida, dejamos continuar la peticion
     }

     //La ruta es protegida, verificamos si esta autenticada
     try {
          //Validamos si tiene un token 
          const cookieStore = await cookies();
          const jwt = cookieStore.get("jwt")?.value;
          if (!jwt) {
               return NextResponse.redirect(new URL("/signin", request.url));
          }
          //Validamos si existe en BDD, y tambien se puede validar que este activo
          const response = await fetch(`${STRAPI_BASE_URL}/api/users/me`, {
               headers: {
                    'Authorization': `Bearer ${jwt}`,//Enviamos el token en el header, para que strapi lo obtenga y valide
                    "Content-Type": "application/json"
               }
          })
          const userResponse = await response.json();
          console.log(userResponse)
          if (!userResponse) { return NextResponse.redirect(new URL("/signin", request.url)); }
          return NextResponse.next();//El usuario esta autenticado, dejamos continuar la peticion

     } catch (error) {
          console.error("Error en el proxy de autenticacion:", error);
          return NextResponse.redirect(new URL("/signin", request.url));//Redirigimos al login en caso de error
     }
}
//Con estas configuraciones, le decimos que solo se ejecuten los proxis en las rutas que no sean de la API, ni archivos estaticos, ni la favicon, ademas de las rutas que queremos proteger
export const config = {
     matcher: [
          "/((?!api|_next/static|_next/image|favicon.ico).*)",
          "/dashboard",
          "/dashboard/:path*"
     ]
}