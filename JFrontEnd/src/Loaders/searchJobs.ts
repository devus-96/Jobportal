import { redirect, type LoaderFunctionArgs } from "react-router";
import { axiosClient } from "../axios/axiosutils";

export const searchJobsLoader = async ({ request }: LoaderFunctionArgs)=>{

    const url= new URL(request.url);
    const params = new URLSearchParams({ page: url.searchParams.get("page") || "1" });
    // N'envoie que les filtres renseignés (sinon l'API recevait la chaîne "null").
    for (const key of ["title", "location"]) {
        const value = url.searchParams.get(key)?.trim();
        if (value) params.set(key, value);
    }
    const res = await axiosClient.get(`/jobs/search?${params.toString()}`);

    if(!res){
        return redirect("/");
    }

  return res.data;
}
