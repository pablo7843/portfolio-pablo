// Reto CTF: el mensaje va cifrado de verdad (AES-GCM) y solo se abre con la clave que forman los cuatro fragmentos.
const SALT = 'iPa/tPofkgqsg/WxgsUZqg==', IV = 'QSjEPwJUCFV8FPKD', DATA = 'jPlO0sVTesWGFfL0vQCHD1bDArKTb3qKZAv08m73DDw+hH6UqjFxiHIMlD0YUpcAFSp6aB/Vc7XCMl54XMAy6z0HoXkMuUjO2Z28wjGjzFAtFV0xVtp+j/OUHu3XCCtJPRGhSF8bmChFplF0sUY8E5Vgx+3ZHG4p/Tzn7lONZYT+mIxr1XbT9sy0s/0eb1gWWQy1B7YBDhi5t7qrFxfWDEi0N4UaWMOi0UId94G7cJ3nEzymvJZXJjoTmNPx9qDoDEeizVCEhFg+L9HxlZMrpwln+TFRYH1Lrt2vsFis4+VviJxUwfCV0Vqusr/6rX6KVtNL0N3Glv+l6zDIxKaXZpbhkWXOAxNTtQgvrZMkw9UaVIJDNcKynkDUeM2q9MYQ+HZDlp94nQ2EybTwTjhQivyL24xWe6rDTPQrrRx4bwpKnoEhfBuNDNy9X4x6hjqsxYkFXCPQlLY799XrF/1qnrTTaDuFP8mD1Lld79DyOARdbQNN8fq4pph7EIyh+x1qozsk70PdtJB/rnBI/ha+XzOzyVOGUWilxPYH7fr4LxWVbZErPRXm5BvFGQvbyrBPg0vulgQEtHqS5ZOkUeIkTdiztmusW3suWANgVjlnKSrdbssImd4fOU+4KeiZZzT/5+6CWBPvzxB1YzrkEyqU98O+z+2MTtAeNfmrDvgymFr4v2eilo6asEU9/RRXDTpRELjeGbjhg0ZJtnYFi6JFgyRdZdn/3Sc8EpAvwfhIkdA7P7GG8WfveleaugLrBkSGcQsWaMY3vOF4xyh9UHlIEDj7fx4W9YlFfqvMTRYxAtdtNWyNqq/N6j+0kYmPo6BukFd+iJ4YUlCIC8ZHN5creY/0ar3eEMzaYQjOtQtZ6xzgt5na7aiz9yAYOVVf9T6rO5piJW54Kb4srBGPLk/3QwaPIWGQRN38ZjYjUm/wrTrLjNC+9BpFpQAhpFTpitwBiIHD4xAret1UnQVCFiQPZlUh+mi8Qzl6OGGzRgVdrxsqwgolqzmKHbaQM/xJdSzBeODBsy1Tz1K6nYJwRIzacYX7WvlDH8qo17k6qrHq+zA/jTCygS91Fknh/DAOaSfmXMyJRosRhiXeoCotC5NCFmZaqidNLJSBW8SHciJSsEvcqYcRDJw5ax92pMYdqEu2S+cfH4pCHqH0fc87Z1Sw8GE67E2nCR1bEvQHy/39FQXhxeja/4HPSlUEfvJ9nrgZMEVNNk7O0jmqoSbx74kFqUNnTvdax/VHiy1WNq+20PlfmUOBmqc2CgGPg0OP01L7+1QjxZg=';
const raw = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export async function solve(guess: string, lang: 'es' | 'en'): Promise<string | null> {
  const key = guess.toLowerCase().replace(/^flag\{|\}$/g, '').trim().replace(/[^a-z]+/g, '_');
  try {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(key), 'PBKDF2', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: raw(SALT), iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw(IV) }, k, raw(DATA))))[lang];
  } catch { return null; } // clave incorrecta: el descifrado falla
}

// Niveles 1 a 4: se compara la huella de la respuesta; el 5 es el mensaje cifrado de arriba.
const PRINTS = ['2582438405a6c052d1e9976f1023e787c2d8e5363dbfd9b8584677166dbaea72', 'db27be762571dfa6803e9d89c1f2830b95d8e38dec2c93ed1b3969a13dca55a3', '9e72836d295f86babb13aeeda2d3dd0425ca9e22b74c595bf6388aa18ef49162', 'c3bf26f03d7f12281725294c2ae95d1bd1c85b4ccd2f48e233ef64bd84123a3d'];
export const tidy = (g: string) => g.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^flag\{|\}$/g, '').trim().replace(/[^a-z0-9]+/g, '_');
export async function level(guess: string): Promise<number> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('pcsec:' + tidy(guess))), hex = [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
  return PRINTS.indexOf(hex) + 1; // 0 = ninguno
}
