'use client'
import Link from 'next/link'
import { useParams } from 'next/navigation'

const content = {
  es: {
    back: '← Volver',
    title: 'Política de Privacidad',
    updated: 'Última actualización: junio de 2026',
    sections: [
      {
        heading: '1. Responsable del tratamiento',
        text: 'TerraGuide, desarrollado por Adrian Wagemans (adrianwagemans@gmail.com). Esta política aplica a la aplicación móvil TerraGuide (iOS y Android) y al sitio web terraguide.vercel.app.',
      },
      {
        heading: '2. Datos que recogemos',
        text: 'La app no requiere cuenta de usuario. Recogemos únicamente:\n\n• Ubicación (cuando está en primer plano): para detectar puntos de interés cercanos y activar la audioguía automáticamente. No se almacena en nuestros servidores.\n• Datos de uso anónimos: ruta visualizada, reproducción de audio y favoritos marcados. No contienen identificadores personales.\n• Caché local: las rutas y audios descargados se guardan en tu dispositivo mediante Isar (base de datos local) y se eliminan al desinstalar la app.',
      },
      {
        heading: '3. Servicios de terceros',
        text: 'La app utiliza los siguientes servicios externos:\n\n• OpenStreetMap (openstreetmap.org): tiles de mapa, sujetos a su política ODbL. No transmite datos personales.\n• Supabase: almacenamiento de imágenes y audios de rutas en servidores dentro de la UE. No almacenamos datos personales de usuarios en Supabase.\n• Railway: alojamiento del servidor de la API en la UE.',
      },
      {
        heading: '4. Finalidad del tratamiento',
        text: 'Los datos de ubicación se usan exclusivamente para la funcionalidad de la audioguía en tiempo real. Los datos de uso anónimos se usan para mejorar la experiencia y proporcionar estadísticas a los ayuntamientos sobre el uso de sus rutas.',
      },
      {
        heading: '5. Base legal (RGPD)',
        text: 'El tratamiento de la ubicación se basa en el consentimiento explícito del usuario, solicitado al instalar la app. Los datos de uso anónimos se tratan bajo interés legítimo para la mejora del servicio.',
      },
      {
        heading: '6. Conservación de datos',
        text: 'Los datos de uso anónimos se conservan durante un máximo de 12 meses. Los datos de ubicación no se almacenan en ningún servidor.',
      },
      {
        heading: '7. Derechos del usuario',
        text: 'Tenés derecho a acceder, rectificar, suprimir y oponerte al tratamiento de tus datos. Para ejercer estos derechos, contactá a: adrianwagemans@gmail.com',
      },
      {
        heading: '8. Menores',
        text: 'La app no está dirigida a menores de 13 años y no recoge conscientemente datos de menores.',
      },
      {
        heading: '9. Cambios en esta política',
        text: 'Cualquier cambio relevante será notificado dentro de la app. La fecha de última actualización aparece en la cabecera de este documento.',
      },
      {
        heading: '10. Contacto',
        text: 'Para cualquier consulta sobre privacidad: adrianwagemans@gmail.com',
      },
    ],
  },
  en: {
    back: '← Back',
    title: 'Privacy Policy',
    updated: 'Last updated: June 2026',
    sections: [
      {
        heading: '1. Data controller',
        text: 'TerraGuide, developed by Adrian Wagemans (adrianwagemans@gmail.com). This policy applies to the TerraGuide mobile app (iOS and Android) and the website terraguide.vercel.app.',
      },
      {
        heading: '2. Data we collect',
        text: 'The app does not require a user account. We collect only:\n\n• Location (foreground only): to detect nearby points of interest and trigger the audio guide automatically. Not stored on our servers.\n• Anonymous usage data: route viewed, audio played and favourites saved. Contains no personal identifiers.\n• Local cache: downloaded routes and audio are stored on your device using Isar (local database) and deleted when the app is uninstalled.',
      },
      {
        heading: '3. Third-party services',
        text: 'The app uses the following external services:\n\n• OpenStreetMap (openstreetmap.org): map tiles, subject to the ODbL licence. No personal data is transmitted.\n• Supabase: storage of route images and audio on EU servers. We do not store personal user data in Supabase.\n• Railway: API server hosted in the EU.',
      },
      {
        heading: '4. Purpose of processing',
        text: 'Location data is used exclusively for the real-time audio guide feature. Anonymous usage data is used to improve the experience and provide municipalities with statistics on route usage.',
      },
      {
        heading: '5. Legal basis (GDPR)',
        text: 'Location processing is based on explicit user consent, requested on app install. Anonymous usage data is processed under legitimate interest for service improvement.',
      },
      {
        heading: '6. Data retention',
        text: 'Anonymous usage data is retained for a maximum of 12 months. Location data is never stored on any server.',
      },
      {
        heading: '7. Your rights',
        text: 'You have the right to access, rectify, erase and object to the processing of your data. To exercise these rights, contact: adrianwagemans@gmail.com',
      },
      {
        heading: '8. Minors',
        text: 'The app is not directed at children under 13 and does not knowingly collect data from minors.',
      },
      {
        heading: '9. Changes to this policy',
        text: 'Any significant changes will be notified within the app. The last updated date appears at the top of this document.',
      },
      {
        heading: '10. Contact',
        text: 'For any privacy-related enquiries: adrianwagemans@gmail.com',
      },
    ],
  },
  de: {
    back: '← Zurück',
    title: 'Datenschutzerklärung',
    updated: 'Zuletzt aktualisiert: Juni 2026',
    sections: [
      {
        heading: '1. Verantwortlicher',
        text: 'TerraGuide, entwickelt von Adrian Wagemans (adrianwagemans@gmail.com). Diese Richtlinie gilt für die TerraGuide Mobile App (iOS und Android) und die Website terraguide.vercel.app.',
      },
      {
        heading: '2. Erhobene Daten',
        text: 'Die App erfordert kein Benutzerkonto. Wir erheben nur:\n\n• Standort (nur im Vordergrund): zur Erkennung nahegelegener Sehenswürdigkeiten und automatischen Aktivierung des Audioguides. Wird nicht auf unseren Servern gespeichert.\n• Anonyme Nutzungsdaten: aufgerufene Route, abgespielte Audios und gespeicherte Favoriten. Enthält keine persönlichen Kennungen.\n• Lokaler Cache: heruntergeladene Routen und Audios werden mit Isar (lokale Datenbank) auf Ihrem Gerät gespeichert und bei Deinstallation gelöscht.',
      },
      {
        heading: '3. Drittanbieterdienste',
        text: 'Die App nutzt folgende externe Dienste:\n\n• OpenStreetMap (openstreetmap.org): Kartenkacheln, unterliegen der ODbL-Lizenz. Es werden keine persönlichen Daten übertragen.\n• Supabase: Speicherung von Routen-Bildern und Audios auf EU-Servern. Wir speichern keine persönlichen Benutzerdaten in Supabase.\n• Railway: API-Server in der EU.',
      },
      {
        heading: '4. Zweck der Verarbeitung',
        text: 'Standortdaten werden ausschließlich für den Echtzeit-Audioguide verwendet. Anonyme Nutzungsdaten dienen der Verbesserung des Dienstes und der Bereitstellung von Statistiken für Gemeinden.',
      },
      {
        heading: '5. Rechtsgrundlage (DSGVO)',
        text: 'Die Standortverarbeitung basiert auf der ausdrücklichen Einwilligung des Nutzers bei der App-Installation. Anonyme Nutzungsdaten werden auf Basis des berechtigten Interesses zur Serviceverbesserung verarbeitet.',
      },
      {
        heading: '6. Datenspeicherung',
        text: 'Anonyme Nutzungsdaten werden maximal 12 Monate aufbewahrt. Standortdaten werden niemals auf einem Server gespeichert.',
      },
      {
        heading: '7. Ihre Rechte',
        text: 'Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Widerspruch gegen die Verarbeitung Ihrer Daten. Zur Ausübung dieser Rechte kontaktieren Sie: adrianwagemans@gmail.com',
      },
      {
        heading: '8. Minderjährige',
        text: 'Die App richtet sich nicht an Kinder unter 13 Jahren und erhebt wissentlich keine Daten von Minderjährigen.',
      },
      {
        heading: '9. Änderungen dieser Richtlinie',
        text: 'Wesentliche Änderungen werden in der App mitgeteilt. Das Datum der letzten Aktualisierung steht oben in diesem Dokument.',
      },
      {
        heading: '10. Kontakt',
        text: 'Für datenschutzbezogene Anfragen: adrianwagemans@gmail.com',
      },
    ],
  },
}

export default function PrivacyPage() {
  const { locale } = useParams<{ locale: string }>()
  const lang = (locale as keyof typeof content) in content ? (locale as keyof typeof content) : 'es'
  const c = content[lang]

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link
          href={`/${locale}`}
          className="text-sm text-green-600 hover:text-green-700 font-medium mb-8 inline-block"
        >
          {c.back}
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-2">{c.title}</h1>
        <p className="text-sm text-gray-400 mb-12">{c.updated}</p>

        <div className="space-y-8">
          {c.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">{section.heading}</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">{section.text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
