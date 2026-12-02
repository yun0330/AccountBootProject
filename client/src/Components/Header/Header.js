import "./Header.css"
import { Link } from "react-router-dom"
const Header = () => {
    return(
    <header>
    <div className="Header">
    <div className="top_logo">
    <Link to="/"><img src="assets/WalletStory_logo.png" alt="logo"/></Link>
    </div>
    <nav className="nav_bar">
    <div className="container">
    <ul className="gnb_wrap">
    <li><a href="#" className="gnb_menu">홈</a></li>
    <li><a href="#feature" className="gnb_menu">기능</a></li>
    <li><a href="#faq" className="gnb_menu">FAQ</a></li>
    </ul>
    </div>
    <div className="info_menu">
    <Link to="/login"><li className="header_menu">로그인</li></Link>
    <div className="menu_line"><li>|</li></div>
    <Link to="/consent"><li className="header_menu">회원가입</li></Link>
    </div>
    </nav>
    </div>
    </header>
    )
}

export default Header;