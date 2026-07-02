import customFetch from "./customFetch";

export const Status = async () => {
  try {
    const response = await customFetch.put(`/admin/issue/status`);
  } catch (error) {
    console.log(error);
  }
};