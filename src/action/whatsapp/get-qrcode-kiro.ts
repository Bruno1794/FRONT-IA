'use server'

import { GET_QRCODE_KIRO } from "@/functions/Api";
import { cookies } from "next/headers";

export default async function getQrcode() {

    const { url } = GET_QRCODE_KIRO();

    const cookieStore = await cookies();

    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${cookieStore.get('token')?.value}`,
        },
        cache: 'no-store'
    });

    if (!response.ok) {
        throw new Error(`Erro ao buscar QR Code: ${response.status}`);
    }

    const responseData = await response.json();

    const original = responseData?.data?.original ?? null;

    return {
        success: original?.success ?? false,
        name: original?.name ?? null,
        token: original?.token ?? null,
        img: original?.qrcode ?? null,
        original
    };
}