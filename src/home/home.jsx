import Header from '../header/header'
import Footer from '../footer/footer'
import style from './home.module.css'
import pudim from '../assets/principalTeste.png'
import Rosca from "../assets/roscadoce_mae.png"
import Caseirinho from "../assets/paes_mae.png"
import Pudim from "../assets/pudim_mae2.png"


import { useNavigate } from 'react-router-dom';
import EastOutlinedIcon from '@mui/icons-material/EastOutlined';

export default function home() {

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
            name: "Rosca doce",
            price: 45.90,
            description: "Rosca doce caseira, macia e saborosa, com cobertura açucarada que derrete na boca.",
            image: Rosca,
            mensagem: "a rosca doce"
        }, {
            id: 3,
            name: "Caseirinho",
            price: 45.90,
            description: "Pão caseirinho fresquinho, com crosta dourada e miolo macio, perfeito para qualquer hora do dia.",
            image: Caseirinho,
            mensagem: "o caseirinho"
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
                <button onClick={() => navigate('/produtos')} className={style.btnSecondary}>Ver todos produtos</button>
            </div>
            <Footer />
        </>
    );
}