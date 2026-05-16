'use server'

import {cookies} from "next/headers";
import { GET_TRANSACTIONS} from "@/functions/Api";
export type Itrasancation = {
    amount: number;
    status: string;
    name: string;
    payer_phone: string;
    created_at: string;



}
export async function getTrasancation(status?: string, date_from?: string, date_to?: string, search?: string, page?: number){

    const token = await cookies()

    try {
        const { url } = GET_TRANSACTIONS(status, date_from,date_to,search,page);
        console.log(url);


        const response = await fetch(url, {
            method: 'GET',
            headers: {'Authorization': `Bearer ${token.get('token')?.value}`},
        })
        const {data, total_paid, pagination} = await response.json();
       //console.log(data);
        return {data, total_paid, pagination}

    }catch(error) {
        console.log(error);
    }

}