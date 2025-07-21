import Header from "../header/header";
import style from "./products.module.css"

import Rosca from "../assets/roscadoce_mae.png"
import Caseirinho from "../assets/paes_mae.png"
import Pudim_brigadeiro from "../assets/pudim_de_brigadeiro.png"
import Pudim from "../assets/pudim_mae2.png"
import Pizza from "../assets/pizza.png"
import Mini_pizza from "../assets/mini_pizza.png"
import Bolo_de_cenoura from "../assets/bolo_de_cenoura.png"
import Footer from "../footer/footer";

export default function products() {

    const Produtos = [
        {
            id: 1,
            name: "Pudim",
            price: 30.00,
            description: "Pudim tradicional, cremoso e suave, com sabor marcante e textura perfeita.",
            image: Pudim,
            mensagem: "o pudim"
        }, {
            id: 2,
            name: "Pudim de brigadeiro",
            price: 30.00,
            description: "Delicioso pudim com camada de brigadeiro, combinando cremosidade e sabor intenso de chocolate.",
            image: Pudim_brigadeiro,
            mensagem: "o pudim de brigadeiro"
        }, {
            id: 3,
            name: "Caseirinho",
            price: 45.90,
            description: "Pão caseiro fresquinho, com crosta dourada e interior macio, ideal para qualquer momento.",
            image: Caseirinho,
            mensagem: "o caseirinho"
        }, {
            id: 4,
            name: "Pizza",
            price: 45.90,
            description: "Pizza artesanal com recheio caprichado, ingredientes frescos e massa crocante.",
            image: Pizza,
            mensagem: "as pizzas"
        }, {
            id: 5,
            name: "Mini Pizza",
            price: 45.90,
            description: "Mini pizzas deliciosas com massa crocante e recheio saboroso, perfeitas para lanches rápidos.",
            image: Mini_pizza,
            mensagem: "as mini pizzas"
        }, {
            id: 6,
            name: "Rosca doce",
            price: 45.90,
            description: "Rosca doce caseira, macia, aromática e coberta com um delicioso glacê açucarado.",
            image: Rosca,
            mensagem: "a rosca doce"
        }, {
            id: 7,
            name: "Bolo de cenoura com cobertura de chocolate",
            price: 30.00,
            description: "Bolo de cenoura fofinho com cobertura de chocolate cremosa e sabor marcante.",
            image: Bolo_de_cenoura,
            mensagem: "o bolo de cenoura"
        }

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
                                    <span className={style.price}>{produto.price.toFixed(2)}</span>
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