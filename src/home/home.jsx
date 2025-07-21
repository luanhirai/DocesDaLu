import Header from '../header/header'
import Footer from '../footer/footer'
import style from './home.module.css'
import pudim from '../assets/principalTeste.png'
import Pizza from "../assets/pizza.png"

import Doce_de_Leite_coco from "../assets/Doce_de_Leite_coco.png"

import Pudim from "../assets/pudim_mae2.png"


import { useNavigate } from 'react-router-dom';
import EastOutlinedIcon from '@mui/icons-material/EastOutlined';

export default function home() {

    const Produtos = [
        {
            id: 1,
            name: "Pudim",
            price: "30.00",
            description: "Pudim tradicional, cremoso e suave, com sabor marcante e textura perfeita.",
            image: Pudim,
            mensagem: "o pudim"
        }, {
            id: 2,
            name: "Doce de leite com coco e chocolate",
            price: "75,00 kg",
            description: "Doce de leite com coco e cobertura de chocolate",
            image: Doce_de_Leite_coco,
            mensagem: "o doce de leite com coco e cobertura de chocolate"
        }, {
            id: 4,
            name: "Pizza",
            price: "45,00",
            description: "Pizza artesanal com recheio caprichado, ingredientes frescos e massa crocante.",
            image: Pizza,
            mensagem: "as pizzas"
        }
    ];

    const navigate = new useNavigate();

    return (
        <>
            <Header />
            <div className={style.page}>

                <div className={style.body}>

                    <div className={style.text}>
                        <h1>Venha conhecer <br /><span>OS MELHORES DOCES</span><br /> de Presidente Prudente !!</h1>
                        <h3>Explore nossos produtos e descubra o sabor único, feito com carinho e dedicação. Os Doces da Lu são sinônimo de qualidade e tradição para toda a família!</h3>
                    </div>

                    <div className={style.buttons}>
                        <button onClick={() => navigate('/produtos')}>Peça agora</button>
                        <h3 onClick={() => navigate('/produtos')}>Explorar mais</h3>
                        <EastOutlinedIcon style={{ color: '#572307' }} />
                    </div>

                </div>

                <div className={style.body}>
                    <img src={pudim} className={style.imgPudim} alt="" />
                </div>
            </div>

            <div className={style.Destaque}>
                <h1>Nossos Destaques</h1>
                <div className={style.divDest}>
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
                <button onClick={() => navigate('/produtos')} className={style.btnSecondary}>Ver todos produtos</button>
            </div>
            <Footer />
        </>
    );
}