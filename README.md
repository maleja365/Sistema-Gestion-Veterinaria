# VetCare — Sistema de Gestión Veterinaria

## Integrantes

- María Alejandra Díaz Estrada
- Santiago Alexander Cárdenas

## 1. Descripción del proyecto

VetCare es una plataforma web para la gestión de información médica y administrativa de mascotas. Permite centralizar la información relacionada con usuarios, mascotas, citas veterinarias, diagnósticos, vacunas e historiales médicos.

El proyecto está desarrollado mediante una arquitectura que separa el frontend, encargado de la interfaz de usuario, del backend, responsable de la lógica del negocio y la comunicación con la base de datos.

## 2. Objetivo

Desarrollar una plataforma web que permita centralizar y gestionar la información médica y administrativa de las mascotas, facilitando el control de citas, historiales médicos, vacunas, usuarios y veterinarios.

## 3. Requerimientos funcionales

El sistema contempla las siguientes funcionalidades:

- Registrar e iniciar sesión de usuarios.
- Registrar, consultar y editar información de mascotas.
- Consultar el historial médico de las mascotas.
- Registrar diagnósticos y vacunas.
- Solicitar, aprobar y cancelar citas veterinarias.
- Gestionar usuarios y veterinarios.
- Controlar el acceso según los roles y permisos implementados.

## 4. Tecnologías utilizadas

### Frontend

- React: biblioteca utilizada para desarrollar las interfaces y los componentes de la aplicación.
- HTML5: estructura de los elementos de la interfaz.
- CSS3: estilos y diseño visual del sistema.
- JavaScript: lógica e interactividad de la aplicación.
- Visual Studio Code: editor utilizado para desarrollar el frontend.
- Node.js y npm: entorno y gestor de paquetes utilizados para ejecutar y administrar las dependencias del frontend.
- Vite: herramienta utilizada para ejecutar y facilitar el desarrollo del frontend.

### Backend

- Java: lenguaje de programación.
- Spring Boot: framework utilizado para desarrollar la aplicación y los servicios del backend.
- API REST: permite la comunicación entre el frontend y el backend.

### Base de datos y control de versiones

- MySQL: sistema gestor de base de datos.
- Git: herramienta de control de versiones.
- GitHub: plataforma utilizada para alojar el repositorio del proyecto.

### Base de datos y control de versiones

- MySQL: sistema gestor de base de datos.
- Git: control de versiones.
- GitHub: alojamiento del repositorio del proyecto.

## 5. Arquitectura del sistema

VetCare está dividido en dos componentes principales:

**Frontend:** desarrollado con React, JavaScript, HTML y CSS. Utiliza componentes para construir las interfaces y facilitar la interacción de los usuarios con las diferentes funcionalidades del sistema. Vite se utiliza como herramienta para ejecutar el entorno de desarrollo.

**Backend:** desarrollado con Java y Spring Boot. Procesa las solicitudes del frontend, aplica la lógica del negocio y gestiona las operaciones de datos mediante los servicios implementados.

La comunicación entre ambos componentes se realiza mediante solicitudes HTTP a los endpoints disponibles en la API, según su configuración.

## 6. Roles del sistema

- **Propietario:** consulta y gestiona la información de sus mascotas, solicita citas y consulta la información médica autorizada.
- **Veterinario:** gestiona la atención veterinaria y registra diagnósticos y vacunas según los permisos implementados.
- **Administrador:** administra los usuarios y veterinarios de acuerdo con las funcionalidades disponibles.

## 7. Instalación y ejecución

### 7.1. Requisitos previos

Para ejecutar el proyecto se requiere:

**Frontend**

-Visual Studio Code.
-Node.js (versión compatible con el proyecto).
-npm (incluido con Node.js).
-Un navegador web.
-Backend

**Backend**
-Java en la versión compatible con el proyecto.
-Maven o Maven Wrapper, según la configuración del backend.
-MySQL para la gestión de la base de datos.

**Control de versiones**
Git, para clonar y actualizar el repositorio.

### 7.2. Obtener el código fuente

Clonar el repositorio de GitHub:

https://github.com/maleja365/Sistema-Gestion-Veterinaria 

Abrir el proyecto en Visual Studio Code y localizar las carpetas correspondientes al frontend y al backend.

### 7.3. Ejecutar el frontend

1. Abrir en Visual Studio Code la carpeta `veterinaria-react`.
2. En la terminal ejecutar:

```bash
npm install
npm run dev
```

3. Abrir http://localhost:5173/ (requiere Node.js 18 o superior).

### 7.4. Configurar la base de datos

1. Iniciar el servicio de MySQL.
2. Crear o importar la base de datos requerida por el proyecto.
3. Configurar las credenciales de conexión en el archivo de configuración correspondiente del backend.
4. Verificar que Spring Boot pueda conectarse correctamente a la base de datos.

Las credenciales deben configurarse de manera segura y no publicarse en el repositorio.

### 7.5. Ejecutar el backend Spring Boot

1. Abrir la carpeta del backend en Visual Studio Code o en el entorno de desarrollo utilizado.
2. Verificar la configuración de Java y Maven.
3. Configurar la conexión a la base de datos.
4. Ejecutar la clase principal de Spring Boot o utilizar el comando compatible con el proyecto.

Si no dispone de Maven Wrapper, se puede utilizar Maven instalado:

```bash
mvn spring-boot:run
```

El puerto del backend depende de la configuración de Spring Boot y debe verificarse en sus archivos de configuración o en la consola de ejecución.

**Documentación de la API:** http://localhost:8080/swagger-ui/index.html#/

## 8. Evidencias del proyecto

- Diagrama de la base de datos.
- <img width="673" height="857" alt="image" src="https://github.com/user-attachments/assets/de3716f8-0908-424f-a928-3138a19473a4" />

-Inicio de sesión SOLO PROPIETARIOS
<img width="1917" height="921" alt="image" src="https://github.com/user-attachments/assets/9ef5bb79-8171-4dce-8909-54dfdbb7fc98" />

-Estadísticas del Panel Administrador
<img width="1917" height="922" alt="image" src="https://github.com/user-attachments/assets/8ba36a8d-1431-4f6c-aa51-4b7b5a081c04" />

- Crud Mascotas
  <img width="1912" height="973" alt="image" src="https://github.com/user-attachments/assets/fc2ad827-3faf-4b66-bd87-c2c763a53552" />
  
  -Crud crear Veterinarios
<img width="1917" height="968" alt="image" src="https://github.com/user-attachments/assets/f93880d8-2229-407d-a999-0c5524139090" />
<img width="1917" height="907" alt="image" src="https://github.com/user-attachments/assets/384695d0-3819-4829-a367-1531a60dc717" />

-Crud Citas
<img width="1592" height="927" alt="image" src="https://github.com/user-attachments/assets/5cc3b2b7-7d01-47ec-98fc-a92a7715af60" />
<img width="1605" height="917" alt="image" src="https://github.com/user-attachments/assets/90098711-1b45-48cc-b7ef-1eee31dbac30" />

-Crud Vacunas
<img width="858" height="772" alt="image" src="https://github.com/user-attachments/assets/2f8ef03f-261a-4533-a24d-0e16abbcc361" />

-Crud Historial Medico
<img width="1628" height="913" alt="image" src="https://github.com/user-attachments/assets/d5371321-441e-4b64-933e-f04e94a8a687" />


- Pruebas de funcionamiento del frontend y backend.
<img width="1912" height="1017" alt="image" src="https://github.com/user-attachments/assets/098e1f53-7c92-4141-9056-1773221ce7cc" />
<img width="1917" height="956" alt="image" src="https://github.com/user-attachments/assets/4482a1ee-3d9c-4108-8f9c-6d947c1aa562" />
<img width="1917" height="1017" alt="image" src="https://github.com/user-attachments/assets/3b5b09a1-3dea-41e6-8dd2-f22a396f4edf" />



- Enlace al tablero de Jira.
- https://malejaestrada31.atlassian.net/jira/software/projects/SCRUM/boards/1?filter=&groupBy=assignee&atlOrigin=eyJpIjoiMzY2NDg0ODE1ZWU2NGY0N2JkODIzNDFkZjI3ZDMwMGUiLCJwIjoiaiJ9

## 9. Control de versiones

El proyecto utiliza Git y GitHub para almacenar el código fuente y registrar los cambios realizados durante el desarrollo.


**Repositorio:** https://github.com/maleja365/Sistema-Gestion-Veterinaria

## 10. Estado del proyecto

## 10. Estado final del proyecto

El proyecto **VetCare** ha sido finalizado, cumpliendo con los objetivos y funcionalidades planteadas. El sistema permite gestionar la información de propietarios, veterinarios y mascotas, así como administrar citas, historiales médicos, diagnósticos y vacunas.

Se completó la integración entre el frontend, el backend y la base de datos, junto con las respectivas pruebas de funcionamiento.

El proyecto queda disponible en GitHub para su consulta y revisión.
en la Version 2
<img width="1917" height="775" alt="image" src="https://github.com/user-attachments/assets/bc5ba47e-984e-44d4-a153-d1e262b0c0af" />


**Repositorio:** https://github.com/maleja365/Sistema-Gestion-Veterinaria

