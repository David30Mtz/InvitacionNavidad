export const invitation = {
  demo: true,
  host: 'En familia',
  title: 'Una Navidad para recordar',
  date: '2026-12-24T20:00:00-06:00',
  venue: 'En casa de la familia',
  address: 'Ubicación por confirmar',
  mapUrl: '',
  whatsapp: '', // 52 + número mexicano de 10 dígitos, sin espacios
  music: '/audio/navidad.mp3', // '/audio/musica.mp3' si tienes permiso para utilizarla
  dress: 'Un toque navideño',
  message: 'Que esta noche nos encuentre juntos, compartiendo risas, abrazos y esos pequeños momentos que se convierten en grandes recuerdos.',
  agenda: [
    { time: '8:00 p. m.', title: 'Bienvenida', description: 'Nos reunimos para comenzar la noche.' },
    { time: '9:00 p. m.', title: 'Cena navideña', description: 'Una mesa llena de cariño y buenos deseos.' },
    { time: '11:00 p. m.', title: 'Intercambio y brindis', description: 'Regalos, risas y momentos para recordar.' },
    { time: '12:00 a. m.', title: '¡Feliz Navidad!', description: 'Un abrazo y un deseo para todos.' }
  ]
}
export const dateLabel = new Intl.DateTimeFormat('es-MX', {dateStyle:'long',timeZone:'America/Mexico_City'}).format(new Date(invitation.date))
export const timeLabel = new Intl.DateTimeFormat('es-MX', {hour:'numeric',minute:'2-digit',hour12:true,timeZone:'America/Mexico_City'}).format(new Date(invitation.date))
export function confirmationMessage(name, attendance, guests) {
  return `¡Hola! 🎄\nConfirmación para la cena navideña.\nNombre: ${name.trim()}\nRespuesta: ${attendance === 'yes' ? 'Sí, asistiré' : 'No podré asistir'}\nTotal de asistentes: ${attendance === 'yes' ? guests : 0}\n¡Felices fiestas!`
}
