'use client'
import { useEffect, useState } from 'react';
import Header from "../header/header";
import style from "./products.module.css"

import Rosca from "../assets/roscadoce_mae.png"
import Caseirinho from "../assets/paes_mae.png"
import Pudim_brigadeiro from "../assets/pudim_de_brigadeiro.png"
import Pudim from "../assets/pudim_mae2.png"
import Pizza from "../assets/pizza.png"
import Mini_pizza from "../assets/mini_pizza.png"
import Sequilhos from "../assets/sequilhos.png"
import Japonesa from "../assets/Japonesa.png"
import Doce_de_Leite_coco from "../assets/Doce_de_Leite_coco.png"
import Bolo_de_cenoura from "../assets/bolo_de_cenoura.png"


import Footer from "../footer/footer";

export default function Products() {

    const [produtos, setProdutos] = useState([]);

    const GetAllDoces = async () => {
        try {
            const response = await fetch(`http://localhost:5290/doces`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' }
            });
            const data = await response.json();
            console.log(data);
            setProdutos(data);
        } catch (e) {
            console.log(e);
        }
    };

    useEffect(() => {
        GetAllDoces();
    }, []);

    return (
        <>
            <Header />
            <div className={style.page}>
                <h1>Nossos produtos</h1>
                <div className={style.products}>
                    {produtos.map((produto) => (
                        <div className={style.product} key={produto.id}>
                            <img src={`http://localhost:5290${produto.imagemUrl}`} alt={produto.titulo} className={style.image} />
                            <div className={style.content}>
                                <div className={style.headerProduct}>
                                    <div className={style.title}>{produto.titulo} </div>
                                    <span className={style.price}>{produto.preco}</span>
                                </div>

                                <div className={style.description}>{produto.descricao}</div>
                                <div className={style.buttons}>
                                    <a href={`https://api.whatsapp.com/send?phone=5518996513686&text=${encodeURIComponent(`Olá, gostaria de saber mais sobre ${produto.mensagem}`)}`} target="_blank" className={style.linkWhats}>Enviar mensagem</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    )
}