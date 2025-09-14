import style from './header.module.css'
import logo from '../assets/logo2.png'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Cookie from 'js-cookie';

import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = Cookie.get('isAdmin');


  const handleLogout = () => {
    Cookie.remove('isAdmin');
    Cookie.remove('token');
    setMenuOpen(false);
    navigate('/');
  };
  return (
    <>
      <div className={style.page}>
        <div className={style.menu}>
          <img className={style.logo} src={logo} alt="" onClick={() => navigate('/')} />
          <h3 onClick={() => navigate('/produtos')}>Produtos</h3>
          <h3 onClick={() => { window.open("https://api.whatsapp.com/send?phone=5518996513686&text=Olá, gostaria de saber mais sobre os produtos", "_blank") }}>
            Contato
          </h3>
        </div>

        <div className={style.menu2}>
          <div className={style.icon} onClick={() => navigate('/produtos')}>
            <ShoppingBagOutlinedIcon />
          </div>
          {/* <div className={style.iconRule}>
            <HorizontalRuleIcon />
          </div> */}
          <div className={style.icon} onClick={() => setMenuOpen(true)}>
            <MenuIcon />
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className={style.overlay}>
          <div className={style.sidebar}>
            <CloseIcon className={style.closeIcon} onClick={() => setMenuOpen(false)} />
            <img className={style.logo} src={logo} alt="" />
            <h3 className={style.linkMenu} onClick={() => { navigate('/'); setMenuOpen(false); }}>Início</h3>
            <h3 className={style.linkMenu} onClick={() => { navigate('/produtos'); setMenuOpen(false); }}>Produtos</h3>
            <h3
              className={style.linkMenu}
              onClick={() => {
                window.open("https://api.whatsapp.com/send?phone=5518996513686&text=Olá, gostaria de saber mais sobre os produtos", "_blank");
                setMenuOpen(false);
              }}
            >
              Contato
            </h3>
            {isAdmin &&
              <h3 className={style.linkMenu} onClick={() => { navigate('/NovoProduto'); setMenuOpen(false); }}>Novo produto</h3>
            }
            {!isAdmin &&
              <h3 className={style.linkMenu} onClick={() => { navigate('/login'); setMenuOpen(false); }}>Login</h3>
            }
            {isAdmin &&
              <h3 className={style.linkMenu} onClick={handleLogout}>Sair</h3>
            }

          </div>
        </div>
      )}
    </>
  );
}
