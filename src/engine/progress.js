export function createProgress() {
  return { blauwtjes: [], secrets: [], gifts: [] };
}

function withId(list, id) {
  return list.includes(id) ? list : [...list, id];
}

export function withBlauwtje(progress, id) {
  return { ...progress, blauwtjes: withId(progress.blauwtjes, id) };
}

export function withSecretFound(progress, id) {
  return { ...progress, secrets: withId(progress.secrets, id) };
}

export function withGiftRevealed(progress, id) {
  return { ...progress, gifts: withId(progress.gifts, id) };
}
