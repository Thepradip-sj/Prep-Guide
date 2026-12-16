import api from "../../utils/axios.js";
export const getCurrentUser = async () => {
    try{
        const response = await api.get("/me");
        console.log(response.data);
        return response.data;
    }catch(error){
        console.error("Error fetching current user:", error);
        return null;
    }
}

