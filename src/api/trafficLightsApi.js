const API_URL = 'https://script.google.com/macros/s/AKfycbwZW-FXTzHeh8qig118Np8Isx6Ka6LznmoWztHGkenM0a8azxe7x1vNyeZ1wrHl2ek/exec';

async function request(url, options) {
  let response;

  try {
    response = await fetch(url, options);
  } catch {
    throw new Error('Немає зв’язку із сервером');
  }

  if (!response.ok) {
    throw new Error(`Сервер відповів зі статусом ${response.status}`);
  }

  let payload;

  try {
    payload = await response.json();
  } catch {
    throw new Error('Сервер повернув відповідь у неочікуваному форматі');
  }

  if (!payload.ok) {
    throw new Error(payload.error?.message || 'Помилка серверної частини');
  }

  return payload.data;
}

export async function listTrafficLights() {
  const data = await request(`${API_URL}?action=list`);
  return data.trafficLights;
}

export async function updateTrafficLightState(id, currentSignal) {
  const data = await request(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'updateState', id, currentSignal }),
  });

  return data.trafficLight;
}