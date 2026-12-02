import "./Find.css";
import { useState,useEffect } from "react";
import axios from "axios";
import { API_BASE_URL } from "../api_config";
import { useNavigate } from "react-router-dom";
const FindPassword = () => {
    const [userId, setUserId] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [userEmailError, setUserEmailError] = useState("");
    const [formValid, setFormValid] = useState(false);
    const navogate = useNavigate();

    const handleFindPassword = async (event) => {
        event.preventDefault();
        const userDTO = {
            userId,
            userEmail
        };
        try {
            const request = await axios.post(`${API_BASE_URL}/member/findpassword`,userDTO, {
                headers: {"Content-Type": "application/json"}
            });

            const temporaryPassword = request.data;

            alert(`임시 비밀번호: ${temporaryPassword} 입니다.\n` +
                "확인을 누르면 로그인 페이지로 이동합니다."
            );
            navogate("/login");
        }catch (error){
            const serverMessage = 
            error.response?.data?.error || "서버 요청을 처리하지 못했습니다.";
            alert(serverMessage);
        }
    };

    useEffect(() => {
        const userIdValid = userId.trim() !== "";
        const userEmailValid = userEmail && !userEmailError;
        setFormValid(
            userIdValid && userEmailValid
        );
    }, [userId,userEmail,userEmailError]);

    const userIdChange = (e) => {
        setUserId(e.target.value);
    };

    const rangeUserEmail = (userEmail) => {
        const range = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return range.test(userEmail);
    };

        const userEmailChange = (e) => {
        const handleUserEmail = e.target.value;
        setUserEmail(handleUserEmail);

        if(!rangeUserEmail(handleUserEmail)) {
            setUserEmailError("이메일 형식이 맞지 않습니다.")
        }
        else {
            setUserEmailError("");
        }
    };

    return(
        <div className="FindPassword">
        <div className="find_logo">
        <img img src="assets/WalletStory_logo.png" alt="logo"/>
        </div>
        <div className="find_box">
        <div className="find_title"><h2>비밀번호 찾기</h2></div>
        <form onSubmit={handleFindPassword}>
        <div className="find_input">
        <label>아이디
        <input type="text" title="아아디" maxLength={20} id="userId" className="find_item" onChange={userIdChange}/></label>
        </div>
        <div className="find_input">
        <label>이메일
        <input type="email" title="이메일" maxLength={200} id="user_Email" className="find_item" onChange={userEmailChange}/></label>
        {userEmailError && <div className="find_msg_error">{userEmailError}</div>}
        </div>
        <div className="find_btn_area">
        <button className="find_btn" disabled={!formValid}>비밀번호 찾기</button>
        </div>
        </form>
        </div>
        </div>
    )
}

export default FindPassword;