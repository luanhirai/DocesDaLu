import style from './footer.module.css'

export default function Footer() {
    return (
        <footer className={style.footer}>
            <div className={style.container}>
                <div className={style.topSection}>
                    <div className={style.brand}>
                        <h3 className={style.title}>Doces da Lu</h3>
                        <p className={style.subtitle}>Os melhores doces de Presidente Prudente</p>
                    </div>
                    <div className={style.socials}>
                        <a href="#" className={style.icon}><i className="fab fa-facebook-f"></i></a>
                        <a href="#" className={style.icon}><i className="fab fa-instagram"></i></a>
                        <a href="#" className={style.icon}><i className="fab fa-whatsapp"></i></a>
                    </div>
                </div>
                <div className={style.bottom}>
                    <p>&copy; 2025 Doces da Lu. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>


    )
}