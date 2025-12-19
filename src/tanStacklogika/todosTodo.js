const API = "http://37.27.29.18:8001";

 export const getCategories = async () => {
  const res = await fetch(`${API}/api/to-dos`);
  return res.json();
};

 export const adduser = async (elem) => {
  const res = await fetch(`${API}/api/to-dos`, {
    method: "POST",
    body: elem,
  });
  return res.json();
};

export const deleteuser = async (id) => {
  const res = await fetch(`${API}/api/to-dos?id=${id}`, 
    { method: "DELETE" });
  return res.json();
};
export const deleteimg = async (id) => {
  const res = await fetch(`${API}/api/to-dos/images/${id}`, 
    { method: "DELETE" });
  return res.json();
};
 
 export const edituser = async (elem) => {
  const res = await fetch(`${API}/api/to-dos`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(elem),
  });
  return res.json();
};

export const chexbox = async ({id,elem}) => {
  const res = await fetch(`${API}/completed?id=${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({elem}),
  });
  return res.json();
};