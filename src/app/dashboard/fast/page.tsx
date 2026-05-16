'use client'
import React from "react";

import {getTrasancation, Itrasancation} from "@/action/fast/get-trasancation";
import styles from "@/app/dashboard/fast/fast.module.css"


export default function PageLista() {

    const [trasacoes, setTransacoes] = React.useState([]);
    const [total, setTotal] = React.useState("");
    const [filtroStatus, setFiltroStatus] = React.useState("paid");
    const [pesquisa, setPesquisa] = React.useState("");
    const [dataInicio, setDataInicio] = React.useState("");
    const [dataFinal, setFinal] = React.useState("");
    const [currentPage, setCurrentPage] = React.useState(1);
    const [lastPage, setLastPage] = React.useState(1);


    React.useEffect(() => {
        async function transaoes() {
            const dados = await getTrasancation(filtroStatus, dataInicio, dataFinal,
                pesquisa, currentPage);
            setTransacoes(dados?.data);
            setTotal(dados?.total_paid);

            setCurrentPage(dados?.pagination.current_page);
            setLastPage(dados?.pagination.total_pages);
        }

        transaoes();
    }, [filtroStatus, dataInicio, dataFinal, pesquisa, currentPage])


    const pageNumbers = [];
    const maxPagesToShow = 5;

    // Cálculo das páginas ao redor da página atual
    const startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    const endPage = Math.min(lastPage, startPage + maxPagesToShow - 1);

    // Corrige o início quando está no final
    const adjustedStartPage = Math.max(1, Math.min(startPage, lastPage - maxPagesToShow + 1));

    for (let i = adjustedStartPage; i <= endPage; i++) {
        pageNumbers.push(i);
    }

    return (
        <>
            <div className="acoesTable">

                <div className="acoes">


                    <button disabled className={styles.valorCard}>{Number(total).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                    })}</button>


                </div>
            </div>
            <section className={`conteiner`}>

                <div className={styles.filtro}>
                    <div className={styles.formGroup}>
                        <select className={styles.filtroSelectd}
                                name="filtroStatus"
                                value={filtroStatus}
                                onChange={(e) => setFiltroStatus(e.target.value)}
                                required>
                            <option value="paid">PAGO</option>
                            <option value="pending">PENDENTE</option>
                            <option value="expired">Expirado</option>
                        </select>
                        <label>Filtro</label>
                    </div>

                    <div className={styles.formGroup}>
                        <input className={styles.filtroSelectd}
                               name="dataInicio"
                               type="date"
                               value={dataInicio}
                               onChange={(e) => setDataInicio(e.target.value)}>

                        </input>
                        <label>Data Inicio</label>
                    </div>
                    <div className={styles.formGroup}>
                        <input className={styles.filtroSelectd}
                               name="dataFinal"
                               type="date"
                               value={dataFinal}
                               onChange={(e) => setFinal(e.target.value)}>

                        </input>
                        <label>Data Final</label>
                    </div>


                    <div className={styles.formGroup}>
                        <input
                            type="text"
                            className={styles.pesquisar}
                            onKeyUp={(e: React.KeyboardEvent<HTMLInputElement>) =>
                                setPesquisa(e.currentTarget.value)
                            }
                            placeholder=" "
                            required={false}

                        />
                        <label>pesquisar</label>
                    </div>
                </div>
                <div className={styles.tableContainer}>

                    <table className={styles.table}>
                        <thead>
                        <tr>
                            <th>Username</th>
                            <th>Telefone</th>
                            <th>valor</th>
                            <th>Status</th>
                            <th>Criado</th>

                        </tr>
                        </thead>
                        <tbody>

                        {trasacoes?.map((item: Itrasancation) =>
                            <tr key={Number(item.name)}>
                                <td>{item.name}</td>
                                <td>
                                    {item.payer_phone?.replace(
                                        /^(\d{2})(\d{2})(\d{5})(\d{4})$/,
                                        '+$1 ($2) $3-$4'
                                    )}
                                </td>
                                <td>
                                    {Number(item.amount).toLocaleString("pt-BR", {
                                        style: "currency",
                                        currency: "BRL",
                                    })}
                                </td>
                                <td>{item.status === "paid" ? <span className="ativo">pago</span>
                                    :item.status === "expired" ? <span className="inativo">EXPIRADO</span> :
                                        <span className="pendente">PENDENTE</span>
                                }

                                </td>
                                <td>{item.created_at
                                    ?.split(' ')[0]
                                    .split('-')
                                    .reverse()
                                    .join('/')}</td>


                            </tr>
                        )}


                        </tbody>
                    </table>
                    <div className={styles.pagination}>
                        <button
                            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                            disabled={currentPage === 1}
                        >
                            Anterior
                        </button>

                        {/* Reticências no início */}
                        {adjustedStartPage > 1 && (
                            <>
                                <button onClick={() => setCurrentPage(1)}>1</button>
                                {adjustedStartPage > 2 && <span className={styles.dots}>...</span>}
                            </>
                        )}

                        {/* Páginas Dinâmicas */}
                        {pageNumbers.map((number) => (
                            <button
                                key={number}
                                className={currentPage === number ? styles.activePage : ''}
                                onClick={() => setCurrentPage(number)}
                            >
                                {number}
                            </button>
                        ))}

                        {/* Reticências no final */}
                        {endPage < lastPage && (
                            <>
                                {endPage < lastPage - 1 && <span className={styles.dots}>...</span>}
                                <button onClick={() => setCurrentPage(lastPage)}>{lastPage}</button>
                            </>
                        )}

                        <button
                            onClick={() => setCurrentPage((p) => Math.min(p + 1, lastPage))}
                            disabled={currentPage === lastPage}
                        >
                            Próxima
                        </button>
                    </div>


                </div>
            </section>
            <div>

            </div>
        </>

    )
}