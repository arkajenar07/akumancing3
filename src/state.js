const STORAGE_KEY = "kolamstrike_visitors";

const savedVisitors = localStorage.getItem(STORAGE_KEY);
let visitors = savedVisitors ? JSON.parse(savedVisitors) : [];

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(visitors));
}

export function getAllVisitors() {
  return visitors;
}

export function addVisitor(visitorData) {
  const newVisitor = {
    id: Date.now(),
    ...visitorData
  };

  visitors.push(newVisitor);
  saveToStorage();

  return newVisitor;
}

export function updateVisitor(id, updatedData) {
  const index = visitors.findIndex((visitor) => visitor.id === Number(id));

  if (index === -1) {
    return false;
  }

  visitors[index] = {
    ...visitors[index],
    ...updatedData,
    id: visitors[index].id
  };

  saveToStorage();
  return true;
}

export function deleteVisitor(id) {
  const index = visitors.findIndex((visitor) => visitor.id === Number(id));

  if (index === -1) {
    return false;
  }

  visitors = visitors.filter((visitor) => visitor.id !== Number(id));
  saveToStorage();

  return true;
}
