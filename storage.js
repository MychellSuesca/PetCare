// storage.js - Capa de persistencia y gestión de datos para PetCare

const PetCareDB = (() => {
    const KEYS = {
        PETS: 'petcare_pets_v1',
        APPOINTMENTS: 'petcare_appointments_v1',
        PROVIDERS: 'petcare_providers_v1',
        SESSION: 'petcare_session_v1'
    };

    const SEED_PROVIDERS = [
        {
            id: 'prov-1',
            name: 'Dr. Alejandro Silva - Clínica VetSalud',
            specialty: 'Veterinaria',
            distanceKm: 1.8,
            rating: 4.9,
            verifiedReviewsCount: 142,
            pricePerHour: 70.000,
            address: 'Av. Las Palmas #45',
            avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80',
            badge: 'Hospital 24H',
            availableSlots: ['09:00', '10:30', '14:00', '16:30']
        },
        {
            id: 'prov-2',
            name: 'Camila Ríos - Pet Stylist Premium',
            specialty: 'Peluquería',
            distanceKm: 3.2,
            rating: 4.8,
            verifiedReviewsCount: 89,
            pricePerHour: 60.000,
            address: 'Calle San Juan #12',
            avatar: 'https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=300&q=80',
            badge: 'Grooming Master',
            availableSlots: ['11:00', '12:00', '15:00', '17:00']
        },
        {
            id: 'prov-3',
            name: 'Carlos Mendoza - Paseos Urbanos Pro',
            specialty: 'Paseador',
            distanceKm: 0.9,
            rating: 4.95,
            verifiedReviewsCount: 210,
            pricePerHour: 20.000,
            address: 'Zona Centro y Parques',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
            badge: 'GPS en Vivo',
            availableSlots: ['08:00', '09:00', '16:00', '17:30']
        },
        {
            id: 'prov-4',
            name: 'Resort & Guardería El Campero',
            specialty: 'Guardería',
            distanceKm: 8.4,
            rating: 4.7,
            verifiedReviewsCount: 65,
            pricePerHour: 10.000,
            address: 'Km 5 Vía Campestre',
            avatar: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=300&q=80',
            badge: 'Área Abierta 2000m²',
            availableSlots: ['08:00', '10:00', '14:00']
        },
        {
            id: 'prov-5',
            name: 'Dra. Elena Gómez - Canis & Felis',
            specialty: 'Veterinaria',
            distanceKm: 5.1,
            rating: 4.9,
            verifiedReviewsCount: 118,
            pricePerHour: 90.000,
            address: 'Transversal 7 #88',
            avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80',
            badge: 'Cirugía Avanzada',
            availableSlots: ['10:00', '11:30', '15:30']
        },
        {
            id: 'prov-6',
            name: 'Mateo Ortiz - Adiestramiento Positivo',
            specialty: 'Adiestramiento',
            distanceKm: 4.0,
            rating: 4.85,
            verifiedReviewsCount: 74,
            pricePerHour: 35.000,
            address: 'A Domicilio / Parques',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
            badge: 'Etología Clínica',
            availableSlots: ['09:00', '13:00', '16:00']
        }
    ];

    const SEED_PETS = [
        {
            id: 'pet-1',
            name: 'Max',
            species: 'Perro',
            breed: 'Beagle',
            age: 4,
            healthAlerts: 'Sensibilidad cutánea, vacunación completa',
            sociability: 'Alta (Muy amigable)',
            weight: 14.2,
            requirements: 'Usar arnés de pecho para paseos por tendencia a tirar de la correa.',
            notesHistory: []
        },
        {
            id: 'pet-2',
            name: 'Luna',
            species: 'Gato',
            breed: 'Siamés',
            age: 2,
            healthAlerts: 'Intolerancia al salmón',
            sociability: 'Baja (Nervioso/Reactivo)',
            weight: 4.1,
            requirements: 'Requiere transportín cubierto durante traslados para reducir estrés.',
            notesHistory: []
        }
    ];

    const SEED_APPOINTMENTS = [
        {
            id: 'APP-101',
            providerId: 'prov-1',
            providerName: 'Dr. Alejandro Silva - Clínica VetSalud',
            providerSpecialty: 'Veterinaria',
            ownerName: 'Laura Gómez',
            ownerContact: '+57 311 456 7890',
            petId: 'pet-1',
            pet: {
                id: 'pet-1',
                name: 'Rocky',
                species: 'Perro',
                breed: 'Beagle',
                age: 4,
                weight: 14.2,
                healthAlerts: 'Sensibilidad cutánea, vacunación completa',
                sociability: 'Alta (Muy amigable)',
                requirements: 'Usar arnés de pecho para paseos por tendencia a tirar de la correa.'
            },
            service: 'Consulta Veterinaria General',
            date: '2026-11-02',
            time: '09:00',
            notes: 'Control general',
            status: 'Pendiente',
            price: 70.000,
            notesHistory: [
                { date: '2026-05-10', text: 'Limpieza dental preventiva realizada. Sin complicaciones.' }
            ]
        }
    ];

    function read(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) {
                localStorage.setItem(key, JSON.stringify(fallback));
                return structuredClone(fallback);
            }
            return JSON.parse(raw);
        } catch (err) {
            console.error('Error leyendo localStorage:', err);
            return structuredClone(fallback);
        }
    }

    function write(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (err) {
            console.error('Error escribiendo en localStorage:', err);
            return false;
        }
    }

    // Sesión y Rol
    function setSession(user) {
        write(KEYS.SESSION, { ...user, loggedAt: new Date().toISOString() });
    }

    function getSession() {
        return JSON.parse(localStorage.getItem(KEYS.SESSION) || 'null');
    }

    function clearSession() {
        localStorage.removeItem(KEYS.SESSION);
    }

    // Proveedores
    function getProviders() {
        return read(KEYS.PROVIDERS, SEED_PROVIDERS);
    }

    // Mascotas
    function getPets() {
        return read(KEYS.PETS, SEED_PETS);
    }

    function upsertPet(petPayload) {
        const pets = getPets();
        const idx = pets.findIndex(p => p.id === petPayload.id);
        if (idx >= 0) {
            pets[idx] = { ...pets[idx], ...petPayload };
        } else {
            pets.push({ notesHistory: [], ...petPayload });
        }
        write(KEYS.PETS, pets);
        return pets;
    }

    // Citas / Reservas
    function getAppointments() {
        return read(KEYS.APPOINTMENTS, SEED_APPOINTMENTS);
    }

    function isSlotAvailable(providerId, date, time) {
        const appointments = getAppointments();
        return !appointments.some(
            app => app.providerId === providerId &&
                   app.date === date &&
                   app.time === time &&
                   app.status !== 'Cancelada'
        );
    }

    function createAppointment(appointment) {
        if (!isSlotAvailable(appointment.providerId, appointment.date, appointment.time)) {
            return { ok: false, error: 'El bloque horario ya fue reservado.' };
        }
        const appointments = getAppointments();
        appointments.push(appointment);
        write(KEYS.APPOINTMENTS, appointments);
        return { ok: true, appointment };
    }

    function updateAppointmentStatus(appId, status) {
        const appointments = getAppointments();
        const app = appointments.find(a => a.id === appId);
        if (!app) return null;
        app.status = status;
        write(KEYS.APPOINTMENTS, appointments);
        return app;
    }

    function addPostServiceNote(appId, noteEntry) {
        const appointments = getAppointments();
        const app = appointments.find(a => a.id === appId);
        if (!app) return null;

        app.notesHistory = app.notesHistory || [];
        app.notesHistory.push(noteEntry);
        app.status = 'Finalizada';
        write(KEYS.APPOINTMENTS, appointments);

        // También reflejar la nota en el expediente de la mascota
        const pets = getPets();
        const pet = pets.find(p => p.id === app.petId);
        if (pet) {
            pet.notesHistory = pet.notesHistory || [];
            pet.notesHistory.push(noteEntry);
            write(KEYS.PETS, pets);
        }

        return app;
    }

    return {
        setSession,
        getSession,
        clearSession,
        getProviders,
        getPets,
        upsertPet,
        getAppointments,
        isSlotAvailable,
        createAppointment,
        updateAppointmentStatus,
        addPostServiceNote
    };
})();
