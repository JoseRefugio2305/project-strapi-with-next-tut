// import { cacheLife } from "next/cache"
import qs from "qs"

export const STRAPI_BASE_URL = process.env.STRAPI_BASE_URL || "http://localhost:1337"
const QUERY_HOME_PAGE = {
     populate: {
          sections: {
               on: {
                    "layout.hero-section": {
                         populate: {
                              image: {
                                   fields: ["url", "alternativeText"]
                              }, link: {
                                   populate: true
                              }
                         }
                    }
               }
          }
     }
}

export async function getHomePage() {
     'use cache'//Esta es una directiva de Next.js para cachear el resultado de la función y evitar múltiples llamadas innecesarias, para usarla primero se tiene que activar en configuraciones los cacheComponents, el cache por defecto tiene 15 minutos esta vida puede ser personalizada, de forma general o para cada función individualmente.
     //Esta directiva puede ser usada a nivel ce componente (funcion) o a nivel de archivo
     // cacheLife({ expire: 60 })//Le indicamos que cache solo durante 60 segundos
     // console.log("Fetching Home Page Data from Strapi...")
     const queryString = qs.stringify(QUERY_HOME_PAGE)//Convertimos el objeto JSON de consulta a una querystring
     const response = await getStrapiData(`/api/home-page?${queryString}`)//Obtenemos la informacion de la página de inicio
     return response?.data
}

export async function getStrapiData(url: string) {
     try {
          const response = await fetch(`${STRAPI_BASE_URL}${url}`)
          if (!response.ok) {
               throw new Error(`HTTP error! status ${response.status}`)
          }

          const data = await response.json()
          return data
     } catch (error) {
          console.error("Error fetching data:", error)
          return null
     }
}

export async function registerUserService(userData: object) {
     const url = `${STRAPI_BASE_URL}/api/auth/local/register`;

     try {
          const response = await fetch(url, {
               method: "POST",
               headers: { "Content-Type": "application/json" },
               body: JSON.stringify(userData)
          });

          const data = await response.json();
          return data
     } catch (error) {
          console.error("Error registrando el usuario:", error);
          throw error;
     }
}

export async function loginUserService(userData: object) {
     const url = `${STRAPI_BASE_URL}/api/auth/local`;

     try {
          const response = await fetch(url, {
               method: "POST",
               headers: { "Content-Type": "application/json" },
               body: JSON.stringify(userData)
          });

          const data = await response.json();
          console.log(data)
     } catch (error) {
          console.error("Error logeando el usuario:", error);
          throw error;
     }
}