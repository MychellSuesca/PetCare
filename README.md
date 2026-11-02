# 🐾 PetCare - Plataforma Web Multipropósito de Servicios para Mascotas

**PetCare** es una plataforma web inteligente e integrada que actúa como un puente digital unificado entre la oferta de servicios especializados (veterinaria, paseos, peluquería, etc.) y la demanda de los propietarios de mascotas. 

El sistema está construido mediante un entorno modular web utilizando **HTML5, Tailwind CSS y JavaScript vainilla**, garantizando una experiencia de usuario fluida, diseño responsivo y alta seguridad en la gestión de datos.

---

## 🚀 Pilares Tecnológicos Fundamentales

La arquitectura de PetCare se sustenta sobre tres pilares clave:

1. **Motor de Búsqueda Indexado y Filtrado Multi-Criterio:**
   * Catálogo estructurado donde los proveedores se organizan por especialidad, localización geográfica, tarifas y disponibilidad.
   * **Algoritmo de Ordenamiento Dinámico:** Prioriza los resultados combinando la **cercanía kilométrica** al usuario con una **métrica ponderada de reputación**, construida exclusivamente a partir de reseñas de transacciones completadas y verificadas.

2. **Sistema de Agendamiento 24/7:**
   * Módulo interactivo conectado en tiempo real a las configuraciones de calendario de los proveedores.
   * Permite a los propietarios visualizar de forma autónoma los bloques horarios libres y emitir solicitudes instantáneas con **prevención de concurrencia** (bloqueando slots duplicados para evitar doble reserva).

3. **Ficha Médica y Comportamental Digital Unificada:**
   * Permite instanciar y administrar perfiles detallados de cada mascota (alertas de salud, nivel de sociabilidad, vacunas y requerimientos de manejo).
   * **Metadatos de Contexto Dinámicos:** Al emitir una reserva, la ficha de la mascota se adjunta automáticamente como metadato al expediente del profesional. Esto garantiza que el veterinario o paseador conozca los antecedentes del animal **antes de iniciar la interacción física**, minimizando riesgos y personalizando el servicio.

---

## 📁 Estructura del Proyecto

El proyecto está compuesto por vistas independientes conectadas mediante un flujo lógico de roles:

* **`login.html`**: Pantalla de autenticación basada en prototipo. Permite ingresar mediante Email/Contraseña, Teléfono con verificación OTP o cuenta de Google, redirigiendo automáticamente según el rol (*Propietario* o *Proveedor*).
* **`index.html`**: Panel principal del **Propietario de Mascota**. Integra la gestión de fichas médicas, el motor de búsqueda multi-criterio y el sistema de agendamiento 24/7.
* **`proveedor.html`**: Dashboard de gestión operativa para el **Proveedor de Servicios**. Permite visualizar métricas del día, filtrar citas por estado, revisar los metadatos de contexto de la mascota y registrar reportes post-servicio.

---

## 🔄 Flujos de Usuario (User Flows)

### 1. Autenticación y Selección de Rol (`login.html`)
* El usuario ingresa a la plataforma y selecciona su rol (Propietario / Proveedor).
* Elige su método de acceso preferido (Email, SMS con verificación OTP o Google OAuth).
* El sistema valida las credenciales y redirige dinámicamente a la interfaz correspondiente (`index.html` o `proveedor.html`).

### 2. Experiencia del Propietario (`index.html`)
* **Paso 1:** Instancia o edita la ficha digital de su mascota (especie, raza, alertas clínicas, sociabilidad).
* **Paso 2:** Busca proveedores aplicando filtros por especialidad, radio en kilómetros, precio y reputación.
* **Paso 3:** Selecciona una fecha, escoge un bloque horario disponible en el calendario 24/7 y confirma la reserva vinculando la mascota.

### 3. Gestión del Proveedor (`proveedor.html`)
* **Paso 1:** Visualiza el resumen operativo diario (citas totales, pendientes, atendidas y score de reputación).
* **Paso 2:** Recibe la solicitud de cita y abre el **Modal de Metadatos de Contexto** para revisar alertas de salud y temperamento de la mascota.
* **Paso 3:** Acepta, ejecuta el servicio con las precauciones necesarias y finaliza la cita registrando observaciones clínicas y recomendaciones.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** HTML5 Semántico.
* **Estilos:** Tailwind CSS (v3 via CDN para prototipado rápido y diseño responsivo).
* **Lógica e Interacción:** JavaScript (Vanilla JS ES6+ con manipulación de DOM, modales interactivos y simulación de estados).
* **Diseño y Arquitectura:** Basado en flujos de experiencia de usuario (Customer Journey Maps y diagramas de flujo operativos).

---

## ⚙️ Cómo Ejecutar el Proyecto Localmente

Al tratarse de una aplicación web basada en HTML y JavaScript estático con múltiples vistas interconectadas:

1. Clona o descarga este repositorio en tu equipo local.
2. Asegúrate de tener los tres archivos principales en la misma carpeta raíz:
   * `login.html`
   * `index.html`
   * `proveedor.html`
3. Abre el archivo **`login.html`** directamente en cualquier navegador web moderno (Google Chrome, Firefox, Edge, Safari).
4. ¡Listo! Puedes probar el flujo completo desde el inicio de sesión hasta la interacción entre el propietario y el panel del proveedor.

---

## 📄 Licencia

Este proyecto se distribuye bajo los términos de la licencia MIT. Siéntete libre de utilizarlo, modificarlo y adaptarlo para proyectos académicos o comerciales.