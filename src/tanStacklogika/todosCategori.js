const API = "http://37.27.29.18:8001/api/categories";

 export const getCategories = async () => {
  const res = await fetch(API);
  return res.json();
};

 export const adduser = async (newCategory) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newCategory),
  });
  return res.json();
};

export const deleteuser = async (id) => {
  const res = await fetch(`${API}?id=${id}`, { method: "DELETE" });
  return res.json();
};
 
 export const edituser = async (elem) => {
  const res = await fetch(`${API}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify( elem ),
  });
  return res.json();
};