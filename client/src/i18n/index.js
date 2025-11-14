import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      'nav.home': 'Home',
      'nav.dashboard': 'Dashboard',
      'nav.requestPickup': 'Request Pickup',
      'nav.login': 'Login',
      'nav.register': 'Register',
      'nav.logout': 'Logout',

      // Common
      'common.loading': 'Loading...',
      'common.submit': 'Submit',
      'common.cancel': 'Cancel',
      'common.save': 'Save',
      'common.edit': 'Edit',
      'common.delete': 'Delete',
      'common.search': 'Search',
      'common.filter': 'Filter',
      'common.sort': 'Sort',
      'common.export': 'Export',
      'common.import': 'Import',

      // Dashboard
      'dashboard.title': 'Dashboard',
      'dashboard.welcome': 'Welcome back',
      'dashboard.stats': 'Statistics',
      'dashboard.requests': 'Requests',
      'dashboard.analytics': 'Analytics',

      // Request Pickup
      'pickup.title': 'Request a Pickup',
      'pickup.formDescription': 'Fill out the form below to schedule a waste pickup',
      'pickup.wasteType': 'Waste Type',
      'pickup.quantity': 'Quantity',
      'pickup.description': 'Description',
      'pickup.address': 'Pickup Address',
      'pickup.date': 'Preferred Date',
      'pickup.time': 'Preferred Time',
      'pickup.contact': 'Contact Phone',
      'pickup.instructions': 'Special Instructions',
      'pickup.photos': 'Photos of Waste Items',
      'pickup.submit': 'Submit Pickup Request',

      // Status
      'status.pending': 'Pending',
      'status.accepted': 'Accepted',
      'status.inProgress': 'In Progress',
      'status.completed': 'Completed',
      'status.cancelled': 'Cancelled',

      // Messages
      'message.success': 'Success',
      'message.error': 'Error',
      'message.warning': 'Warning',
      'message.info': 'Information',

      // Collector Dashboard
      'collector.title': 'Collector Dashboard',
      'collector.availableRequests': 'Available Requests',
      'collector.activePickups': 'Active Pickups',
      'collector.completed': 'Completed',
      'collector.acceptRequest': 'Accept Request',
      'collector.startPickup': 'Start Pickup',
      'collector.complete': 'Complete',
      'collector.contactCustomer': 'Contact Customer',
      'collector.viewLocation': 'View Location',

      // Analytics
      'analytics.earnings': 'Earnings',
      'analytics.pickups': 'Pickups',
      'analytics.rating': 'Rating',
      'analytics.performance': 'Performance',
      'analytics.trends': 'Trends',

      // Settings
      'settings.title': 'Settings',
      'settings.profile': 'Profile',
      'settings.notifications': 'Notifications',
      'settings.security': 'Security',
      'settings.language': 'Language',

      // Validation
      'validation.required': 'This field is required',
      'validation.email': 'Please enter a valid email',
      'validation.phone': 'Please enter a valid phone number',
      'validation.minLength': 'Minimum length is {{count}} characters',
      'validation.maxLength': 'Maximum length is {{count}} characters'
    }
  },
  es: {
    translation: {
      // Navigation
      'nav.home': 'Inicio',
      'nav.dashboard': 'Panel',
      'nav.requestPickup': 'Solicitar Recogida',
      'nav.login': 'Iniciar Sesión',
      'nav.register': 'Registrarse',
      'nav.logout': 'Cerrar Sesión',

      // Common
      'common.loading': 'Cargando...',
      'common.submit': 'Enviar',
      'common.cancel': 'Cancelar',
      'common.save': 'Guardar',
      'common.edit': 'Editar',
      'common.delete': 'Eliminar',
      'common.search': 'Buscar',
      'common.filter': 'Filtrar',
      'common.sort': 'Ordenar',
      'common.export': 'Exportar',
      'common.import': 'Importar',

      // Dashboard
      'dashboard.title': 'Panel de Control',
      'dashboard.welcome': 'Bienvenido de vuelta',
      'dashboard.stats': 'Estadísticas',
      'dashboard.requests': 'Solicitudes',
      'dashboard.analytics': 'Análisis',

      // Request Pickup
      'pickup.title': 'Solicitar una Recogida',
      'pickup.description': 'Complete el formulario para programar una recogida de residuos',
      'pickup.wasteType': 'Tipo de Residuo',
      'pickup.quantity': 'Cantidad',
      'pickup.details': 'Descripción',
      'pickup.address': 'Dirección de Recogida',
      'pickup.date': 'Fecha Preferida',
      'pickup.time': 'Hora Preferida',
      'pickup.contact': 'Teléfono de Contacto',
      'pickup.instructions': 'Instrucciones Especiales',
      'pickup.photos': 'Fotos de los Residuos',
      'pickup.submit': 'Enviar Solicitud de Recogida',

      // Status
      'status.pending': 'Pendiente',
      'status.accepted': 'Aceptado',
      'status.inProgress': 'En Progreso',
      'status.completed': 'Completado',
      'status.cancelled': 'Cancelado',

      // Messages
      'message.success': 'Éxito',
      'message.error': 'Error',
      'message.warning': 'Advertencia',
      'message.info': 'Información',

      // Collector Dashboard
      'collector.title': 'Panel del Recolector',
      'collector.availableRequests': 'Solicitudes Disponibles',
      'collector.activePickups': 'Recogidas Activas',
      'collector.completed': 'Completadas',
      'collector.acceptRequest': 'Aceptar Solicitud',
      'collector.startPickup': 'Iniciar Recogida',
      'collector.complete': 'Completar',
      'collector.contactCustomer': 'Contactar Cliente',
      'collector.viewLocation': 'Ver Ubicación',

      // Analytics
      'analytics.earnings': 'Ganancias',
      'analytics.pickups': 'Recogidas',
      'analytics.rating': 'Calificación',
      'analytics.performance': 'Rendimiento',
      'analytics.trends': 'Tendencias',

      // Settings
      'settings.title': 'Configuración',
      'settings.profile': 'Perfil',
      'settings.notifications': 'Notificaciones',
      'settings.security': 'Seguridad',
      'settings.language': 'Idioma',

      // Validation
      'validation.required': 'Este campo es obligatorio',
      'validation.email': 'Por favor ingrese un email válido',
      'validation.phone': 'Por favor ingrese un teléfono válido',
      'validation.minLength': 'La longitud mínima es {{count}} caracteres',
      'validation.maxLength': 'La longitud máxima es {{count}} caracteres'
    }
  },
  fr: {
    translation: {
      // Navigation
      'nav.home': 'Accueil',
      'nav.dashboard': 'Tableau de Bord',
      'nav.requestPickup': 'Demander une Collecte',
      'nav.login': 'Connexion',
      'nav.register': 'S\'inscrire',
      'nav.logout': 'Déconnexion',

      // Common
      'common.loading': 'Chargement...',
      'common.submit': 'Soumettre',
      'common.cancel': 'Annuler',
      'common.save': 'Sauvegarder',
      'common.edit': 'Modifier',
      'common.delete': 'Supprimer',
      'common.search': 'Rechercher',
      'common.filter': 'Filtrer',
      'common.sort': 'Trier',
      'common.export': 'Exporter',
      'common.import': 'Importer',

      // Dashboard
      'dashboard.title': 'Tableau de Bord',
      'dashboard.welcome': 'Bienvenue',
      'dashboard.stats': 'Statistiques',
      'dashboard.requests': 'Demandes',
      'dashboard.analytics': 'Analyses',

      // Request Pickup
      'pickup.title': 'Demander une Collecte',
      'pickup.formDescription': 'Remplissez le formulaire pour programmer une collecte de déchets',
      'pickup.wasteType': 'Type de Déchet',
      'pickup.quantity': 'Quantité',
      'pickup.itemDescription': 'Description',
      'pickup.address': 'Adresse de Collecte',
      'pickup.date': 'Date Préférée',
      'pickup.time': 'Heure Préférée',
      'pickup.contact': 'Téléphone de Contact',
      'pickup.instructions': 'Instructions Spéciales',
      'pickup.photos': 'Photos des Déchets',
      'pickup.submit': 'Soumettre la Demande de Collecte',

      // Status
      'status.pending': 'En Attente',
      'status.accepted': 'Accepté',
      'status.inProgress': 'En Cours',
      'status.completed': 'Terminé',
      'status.cancelled': 'Annulé',

      // Messages
      'message.success': 'Succès',
      'message.error': 'Erreur',
      'message.warning': 'Avertissement',
      'message.info': 'Information',

      // Collector Dashboard
      'collector.title': 'Tableau de Bord Collecteur',
      'collector.availableRequests': 'Demandes Disponibles',
      'collector.activePickups': 'Collectes Actives',
      'collector.completed': 'Terminées',
      'collector.acceptRequest': 'Accepter la Demande',
      'collector.startPickup': 'Commencer la Collecte',
      'collector.complete': 'Terminer',
      'collector.contactCustomer': 'Contacter le Client',
      'collector.viewLocation': 'Voir l\'Emplacement',

      // Analytics
      'analytics.earnings': 'Gains',
      'analytics.pickups': 'Collectes',
      'analytics.rating': 'Évaluation',
      'analytics.performance': 'Performance',
      'analytics.trends': 'Tendances',

      // Settings
      'settings.title': 'Paramètres',
      'settings.profile': 'Profil',
      'settings.notifications': 'Notifications',
      'settings.security': 'Sécurité',
      'settings.language': 'Langue',

      // Validation
      'validation.required': 'Ce champ est obligatoire',
      'validation.email': 'Veuillez saisir un email valide',
      'validation.phone': 'Veuillez saisir un numéro de téléphone valide',
      'validation.minLength': 'La longueur minimale est de {{count}} caractères',
      'validation.maxLength': 'La longueur maximale est de {{count}} caractères'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,

    interpolation: {
      escapeValue: false, // React already does escaping
    },

    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;