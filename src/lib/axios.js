import axios from "axios"

const baseUrl ="http://localhost:4000"

export const publicInstance = axios.create({
    baseURL:baseUrl
})

export const privateInstance = axios.create({
    baseURL:baseUrl
});


privateInstance.interceptors.request.use(
    (config )=>{
        const token = localStorage.getItem("token")

        if (token){
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    }
)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       