import style from './header.module.css'
import logo from '../assets/logo2.png'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import HorizontalRuleIcon from '@mui/icons-material/HorizontalRule';

import { useNavigate } from 'react-router-dom';

export default function Header() { 
  const navigate = useNavigate(); 

  return (
    <div className={style.page}>
      <div className={style.menu}>
        <img className={style.logo} src={logo} alt="" onClick={() => navigate('/')} />
        <h3 onClick={() => navigate('/produtos')}>Produtos</h3>
        <h3>Contato</h3>
      </div>
      <div className={style.menu2}>
        <div className={style.icon} onClick={() => navigate('/produtos')}><ShoppingBagOutlinedIcon /></div>
        <div className={style.iconRule}><HorizontalRuleIcon /></div>
        <div className={style.icon}><MenuIcon /></div>
      </div>
    </div>
  );
}
