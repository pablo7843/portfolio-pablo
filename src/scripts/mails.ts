// Correos de PHISHING.EXE. Empresas inventadas y dominios .example, que están reservados y no existen.
export interface Mail { from: string; addr: string; subject: string; body: string; file?: string; link?: string; scam: boolean; why: string }
const m = (scam: boolean, from: string, addr: string, subject: string, body: string, why: string, x: { link?: string; file?: string } = {}): Mail => ({ scam, from, addr, subject, body, why, ...x });
export const MAILS: Record<'es' | 'en', Mail[]> = {
  es: [
    m(true, 'Banco Luna', 'avisos@bancoluna-verifica.example', 'Tu cuenta será bloqueada en 24 horas', 'Estimado cliente: confirma tus claves ahora o perderás el acceso.', 'Prisa, amenaza y un dominio que no es el del banco. Ningún banco pide las claves por correo.', { link: 'bancoluna-verifica.example/entrar' }),
    m(false, 'Banco Luna', 'avisos@bancoluna.example', 'Tu extracto ya está disponible', 'Puedes verlo en la app, como siempre. Por seguridad, este correo no lleva enlaces.', 'Dominio correcto, sin prisas y sin enlaces: te manda a la app de siempre.'),
    m(true, 'PaqueYa', 'envios@paqueya.example.pago-envio.example', 'Tu paquete está retenido', 'Falta pagar 1,99 € de aduana. Si no lo haces hoy, lo devolveremos.', 'En un dominio manda el final: esto es de pago-envio.example, no de paqueya.example.', { link: 'paqueya.example.pago-envio.example' }),
    m(false, 'PaqueYa', 'envios@paqueya.example', 'Tu paquete llega mañana', 'Pasaremos entre las 10:00 y las 14:00. No tienes que hacer nada.', 'No pide datos ni dinero, y el dominio es el de la empresa.'),
    m(true, 'Marta, dirección', 'marta.direccion@correo-gratis.example', 'Urgente y confidencial', 'Estoy reunida y no puedo hablar. Compra 5 tarjetas regalo y mándame los códigos.', 'Es el fraude del jefe: urgencia, secreto y una cuenta personal. Llama por teléfono antes de hacer nada.'),
    m(false, 'NubeBox', 'no-reply@nubebox.example', 'Nuevo inicio de sesión', 'Si has sido tú, no hagas nada. Si no, cambia la contraseña desde los ajustes de tu cuenta.', 'Avisa y no te da un enlace: te pide entrar por tu cuenta. Así debe ser.'),
    m(true, 'NubeBox', 'seguridad@nubeb0x.example', 'Tus fotos se borrarán hoy', 'Tu espacio está lleno. Inicia sesión aquí para no perderlas.', 'Mira bien el dominio: nubeb0x lleva un cero en lugar de una «o».', { link: 'nubeb0x.example/salvar-fotos' }),
    m(true, 'Talleres Rubio', 'facturas@talleresrubio.example', 'Factura pendiente', 'Te adjunto la factura. Si no se ve, desactiva el antivirus.', 'El archivo acaba en .exe: es un programa, no un PDF. Y nadie honrado te pide quitar el antivirus.', { file: 'factura.pdf.exe' }),
    m(false, 'Instituto Faro', 'secretaria@institutofaro.example', 'Cambio de aula', 'La clase de redes del jueves pasa al aula 12, a la misma hora.', 'Información normal: ni enlaces, ni archivos, ni prisas.'),
    m(true, 'Regalos Ya', 'premios@gana-ya.example', '¡Has ganado un móvil!', 'Eres el visitante un millón. Solo pagas el envío: deja aquí tu tarjeta.', 'Si no has participado, no has ganado. Buscan los datos de tu tarjeta.', { link: 'gana-ya.example/tarjeta' }),
    m(false, 'Tiendona', 'pedidos@tiendona.example', 'Pedido 4821 confirmado', 'Gracias por tu compra de ayer. Tienes el detalle en tu cuenta.', 'Responde a algo que hiciste tú y no te pide nada.'),
    m(true, 'Álex', 'alex.nuevo@correo-gratis.example', 'Me ha llegado mal un código', 'He puesto tu número sin querer. ¿Me pasas el código de 6 cifras que te ha llegado?', 'Ese código abre tu cuenta. No se comparte con nadie, ni con un amigo.'),
  ],
  en: [
    m(true, 'Luna Bank', 'alerts@lunabank-verify.example', 'Your account will be blocked in 24 hours', 'Dear customer: confirm your password now or you will lose access.', 'Rush, threat and a domain that is not the bank’s. No bank asks for passwords by email.', { link: 'lunabank-verify.example/login' }),
    m(false, 'Luna Bank', 'alerts@lunabank.example', 'Your statement is ready', 'You can see it in the app, as usual. For your safety, this email has no links.', 'Right domain, no rush and no links: it sends you to the app you already use.'),
    m(true, 'ParcelNow', 'delivery@parcelnow.example.pay-shipping.example', 'Your parcel is on hold', 'You owe €1.99 in customs fees. Pay today or we will return it.', 'In a domain the ending is what counts: this one belongs to pay-shipping.example, not parcelnow.example.', { link: 'parcelnow.example.pay-shipping.example' }),
    m(false, 'ParcelNow', 'delivery@parcelnow.example', 'Your parcel arrives tomorrow', 'We will come between 10:00 and 14:00. You do not need to do anything.', 'It asks for neither data nor money, and the domain is the company’s.'),
    m(true, 'Martha, CEO', 'martha.ceo@free-mail.example', 'Urgent and confidential', 'I am in a meeting and cannot talk. Buy 5 gift cards and send me the codes.', 'This is CEO fraud: urgency, secrecy and a personal account. Make a phone call before doing anything.'),
    m(false, 'CloudBox', 'no-reply@cloudbox.example', 'New sign-in', 'If it was you, do nothing. If not, change your password in your account settings.', 'It warns you without giving a link: it asks you to go in on your own. That is how it should be.'),
    m(true, 'CloudBox', 'security@cl0udbox.example', 'Your photos will be deleted today', 'Your storage is full. Sign in here so you do not lose them.', 'Look closely at the domain: cl0udbox has a zero instead of an “o”.', { link: 'cl0udbox.example/save-photos' }),
    m(true, 'Rubio Garage', 'invoices@rubiogarage.example', 'Unpaid invoice', 'The invoice is attached. If it does not open, turn off your antivirus.', 'The file ends in .exe: it is a program, not a PDF. And nobody honest asks you to turn off the antivirus.', { file: 'invoice.pdf.exe' }),
    m(false, 'Beacon College', 'office@beaconcollege.example', 'Room change', 'Thursday’s networking class moves to room 12, at the same time.', 'Ordinary information: no links, no files, no rush.'),
    m(true, 'Gifts Now', 'prizes@win-now.example', 'You have won a phone!', 'You are visitor number one million. Just pay the shipping: enter your card here.', 'If you did not take part, you did not win. They want your card details.', { link: 'win-now.example/card' }),
    m(false, 'Shopster', 'orders@shopster.example', 'Order 4821 confirmed', 'Thanks for yesterday’s purchase. The details are in your account.', 'It answers something you did and asks for nothing.'),
    m(true, 'Alex', 'alex.new@free-mail.example', 'A code went to you by mistake', 'I typed your number by accident. Can you send me the 6-digit code you just got?', 'That code opens your account. Never share it with anyone, not even a friend.'),
  ],
};
export const ROUND = 8;
/** Una partida: mitad estafas y mitad reales, mezcladas. */
export function deal(all: Mail[], R: () => number = Math.random) {
  const mix = <T>(a: T[]) => a.map(v => [R(), v] as const).sort((x, y) => x[0] - y[0]).map(v => v[1]);
  return mix([true, false].flatMap(s => mix(all.filter(x => x.scam === s)).slice(0, ROUND / 2)));
}
