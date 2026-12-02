import "./FindIdResult.css"
import { useLocation,Navigate,Link } from "react-router-dom"
const FindIdResult = () => {
    const location = useLocation();
    const userId = location.state?.userId; 
    
    if (!userId) {
        return <Navigate to="/findid" replace/>
    }

    return(
    <div className="FindIdResult">
    <div className="findresult_logo">
    <img img src="assets/WalletStory_logo.png" alt="logo"/>
    </div>
    <div className="result_title">
    <h2>아아디 찾기 결과</h2>
    </div>
    <div className="result_id">
    <p>회원가입 시 사용한 아이디는: <span>{userId}</span> 입니다.</p>
    </div>
    <div className="result_btn_area">
    <Link to="/login"><button className="result_btn">로그인 하기</button></Link>
    <Link to="/"><button className="result_btn">비밀번호 찾기</button></Link>
    </div>
    </div>
    )
}

export default FindIdResult;