'use client'

import React from "react";
import Image from "next/image";



import getQrcode from "@/action/whatsapp/get-qrcode-kiro";
import styles from "./whats.module.css"

export default function WhasPage() {

    const [qrCode, setQrCode] = React.useState<string | null>(null);
    const [connected, setConnected] = React.useState(false);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {

        let mounted = true;

        const verificarConexao = async () => {

            try {

                const response = await getQrcode();

                if (!mounted) {
                    return;
                }

                console.log('Resposta Kirago:', response);

                /*
                 * Se existe QR Code, ainda está aguardando conexão.
                 */
                if (response.img) {

                    setQrCode(response.img);
                    setConnected(false);
                    setLoading(false);
                    setError(null);

                    return false;
                }

                /*
                 * Se não existe mais QR Code,
                 * consideramos que a conexão foi realizada.
                 */
                setQrCode(null);
                setConnected(true);
                setLoading(false);
                setError(null);

                return true;

            } catch (err) {

                console.error(
                    'Erro ao verificar conexão WhatsApp:',
                    err
                );

                if (mounted) {
                    setLoading(false);
                    setError(
                        'Não foi possível verificar a conexão com o WhatsApp.'
                    );
                }

                return false;
            }
        };

        /*
         * Primeira consulta imediatamente
         */
        verificarConexao();

        /*
         * Continua consultando a cada 3 segundos
         */
        const interval = setInterval(async () => {

            const isConnected = await verificarConexao();

            /*
             * Quando conectar,
             * não precisamos continuar consultando.
             */
            if (isConnected) {
                clearInterval(interval);
            }

        }, 3000);

        return () => {

            mounted = false;

            clearInterval(interval);
        };

    }, []);

    return (
        <section className="conteiner">

            <h1>Conexão com WhatsApp</h1>

            {connected ? (

                <div>

                    <p>
                        ✅ WhatsApp está conectado
                        <br />
                        Para desconectar basta remover a conexão em seu celular.
                    </p>

                    <br />

                    <Image
                        src="/img/conectado.gif"
                        alt="WhatsApp conectado"
                        width={350}
                        height={350}
                        className={styles.imgGif}
                    />

                </div>

            ) : error ? (

                <div>

                    <p>{error}</p>

                    <p>
                        Tentando novamente...
                    </p>

                </div>

            ) : qrCode ? (

                <div>

                    <p>
                        Escaneie o QR Code abaixo com seu WhatsApp
                    </p>

                    <br />

                    <img
                        src={qrCode}
                        alt="QR Code WhatsApp"
                        width={300}
                        height={300}
                    />

                </div>

            ) : loading ? (

                <p>
                    Carregando QR Code...
                </p>

            ) : (

                <p>
                    Aguardando QR Code...
                </p>

            )}

        </section>
    );
}