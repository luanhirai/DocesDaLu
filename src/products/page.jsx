import Header from "../header/header";
import style from "./products.module.css"

import Rosca from "../assets/roscadoce_mae.png"
import Caseirinho from "../assets/paes_mae.png"
import Pudim_brigadeiro from "../assets/pudim_de_brigadeiro.png"
import Pudim from "../assets/pudim_mae2.png"
import Pizza from "../assets/pizza.png"
import Mini_pizza from "../assets/mini_pizza.png"
import Sequilhos from  "../assets/sequilhos.png"
import Japonesa from "../assets/Japonesa.png"
import Doce_de_Leite_coco from "../assets/Doce_de_Leite_coco.png"
import Manjar_de_chocolate from "../assets/ManjarDeChocolate.png"
import Bolo_de_cenoura_coco from "../assets/BoloDeCenouraComChocolateECoco.png"
import Bolo_de_cenoura_com_chocolate from "../assets/BoloDeCenouraComChocolate.png"

import Footer from "../footer/footer";

export default function products() {

    const Produtos = [
        {
            id: 1,
            name: "Pudim",
            price: "30,00",
            description: "Pudim tradicional, cremoso e suave, com sabor marcante e textura perfeita.",
            image: Pudim,
            mensagem: "o pudim"
        }, {
            id: 2,
            name: "Pudim de brigadeiro",
            price: "30,00",
            description: "Delicioso pudim com camada de brigadeiro, combinando cremosidade e sabor intenso de chocolate.",
            image: Pudim_brigadeiro,
            mensagem: "o pudim de brigadeiro"
        }, {
            id: 3,
            name: "Manjar de chocolate",
            price: "38,00",
            description: "Bolo de cenoura fofinho com cobertura de chocolate cremosa e sabor marcante.",
            image: Manjar_de_chocolate,
            mensagem: "o manjar de chocolate"
        },  {
            id: 11,
            name: "Bolo de cenoura c/ cobertura de chocolate e coco",
            price: "35,00",
            description: "Bolo de cenoura fofinho com cobertura de chocolate e finalizado com coco.",
            image: Bolo_de_cenoura_coco,
            mensagem: "o bolo de cenoura com cobertura de chocolate e coco"
        },{
            id: 12,
            name: "Bolo de cenoura c/ cobertura de chocolate",
            price: "35,00",
            description: "Bolo de cenoura fofinho com cobertura de chocolate cremosa e sabor marcante.",
            image: Bolo_de_cenoura_com_chocolate,
            mensagem: "o bolo de cenoura com cobertura de chocolate"
        }, {
            id: 4,
            name: "Pizza",
            price: "45,00",
            description: "Pizza artesanal com recheio caprichado, ingredientes frescos e massa crocante.",
            image: Pizza,
            mensagem: "as pizzas"
        }, 
        //{
        //     id: 5,
        //     name: "Mini Pizza",
        //     price: "45.90",
        //     description: "Mini pizzas deliciosas com massa crocante e recheio saboroso, perfeitas para lanches rápidos.",
        //     image: Mini_pizza,
        //     mensagem: "as mini pizzas"
        // }, 
        {
            id: 6,
            name: "Rosca doce",
            price: "35,00 kg",
            description: "Rosca doce caseira, macia, aromática e coberta com um delicioso glacê açucarado.",
            image: Rosca,
            mensagem: "a rosca doce"
        },{
            id: 7,
            name: "Caseirinho / mínimo 10",
            price: "18,50 kg",
            description: "Pão caseiro fresquinho, com crosta dourada e interior macio, ideal para qualquer momento.",
            image: Caseirinho,
            mensagem: "o caseirinho"
        },  {
            id: 8,
            name: "Sequilhos",
            price: "47,00 kg",
            description: "Deliciosos sequilhos artesanais, feitos com ingredientes selecionados. Leves, macios e com aquele sabor caseiro que derrete na boca.",
            image: Sequilhos,
            mensagem: "o sequilhos"
        }, {
            id: 9,
            name: "Bolacha japonesa",
            price: "47,00 kg",
            description: "Bolachinhas japonesas crocantes, com textura única e sabor delicado. Perfeitas para acompanhar um chá ou café.",
            image: Japonesa,
            mensagem: "a bolachinha japonesa"
        }, {
            id: 10,
            name: "Doce de leite com coco e chocolate",
            price: "75,00 kg",
            description: "Doce de leite com coco e cobertura de chocolate",
            image: Doce_de_Leite_coco,
            mensagem: "o doce de leite com coco e cobertura de chocolate"
        },
    ];

    return (
        <>
            <Header />
            <div className={style.page}>
                <h1>Nossos produtos</h1>
                <div className={style.products}>
                    {Produtos.map((produto) => (
                        <div className={style.product} key={produto.id}>
                            <img src={produto.image} alt={produto.name} className={style.image} />
                            <div className={style.content}>
                                <div className={style.headerProduct}>
                                    <div className={style.title}>{produto.name} </div>
                                    <span className={style.price}>{produto.price}</span>
                                </div>

                                <div className={style.description}>{produto.description}</div>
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