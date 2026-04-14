
import db from "$lib/db.js";
import { redirect } from "@sveltejs/kit";

export const actions = {
    default: async ({ request }) => {

        const formData = await request.formData();
        

        const movie = {
            title: formData.get('title')?.toString() || "",
            year: parseInt(formData.get('year')?.toString() || "0"), 
            length: formData.get('length')?.toString() || "",
            poster: formData.get('poster')?.toString() || "/images/placeholder.jpg"
        };


        await db.createMovie(movie);

        throw redirect(303, "/movies");
    }
};