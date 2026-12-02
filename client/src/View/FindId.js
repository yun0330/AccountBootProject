import "./Find.css";
import { useState,useEffect } from "react";
import axios from "axios";
import { API_BASE_URL } from "../api_config";
import { Link, useNavigate } from "react-router-dom";
const FindId = () => {
    const [userEmail, setUserEmail] = useState("");
    const [userEmailError, setUserEmailError] = useState("")
    const [userPhone, setUserPhone] = useState("");
    const [userPhoneError, setUserPhoneError] = useState("")
    const [formValid, setFormValid] = useState(false);
    const navigate = useNavigate();

    const handleFindId = async (event) => {
        event.preventDefault();
        const userDTO = {
            userEmail,
            userPhone
        };
        try {
            const request = await axios.post(`${API_BASE_URL}/member/findid`,userDTO, {
                headers: {"Content-Type": "application/json"}
            });
            navigate("/findidresult", {
                state: {
                    userId: request.data.userId
                }
            });
        } catch (error) {
            const serverMessage = 
            error.response?.data?.error || "서버 요청을 처리하지 못했습니다.";
            alert(serverMessage);
        }
    };

    useEffect(() => {
        const userEmailValid = userEmail && !userEmailError;
        const userPhoneValid = userPhone && !userPhoneError;
        setFormValid(
            userEmailValid &&
            userPhoneValid
        );
    }, [userEmail, userPhone,userEmailError,userPhoneError]);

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

    const rangeUserPhone = (userPhone) => {
        const range = /^[0-9]{11}$/;
        return range.test(userPhone);
    };

    const userPhoneChange = (e) => {
        const handleUserPhone = e.target.value;
        setUserPhone(handleUserPhone);

        if(!rangeUserPhone(handleUserPhone)) {
            setUserPhoneError("휴대폰 번호는 숫자만 입력해주세요")
        }
        else {
            setUserPhoneError("");
        }
    };

    return(
        <div className="FindId">
        <div className="find_logo">
        <Link to="/"><img img src="assets/WalletStory_logo.png" alt="logo"/></Link>
        </div>
        <div className="find_box">
        <div className="find_title"><h2>아이디 찾기</h2></div>
        <form onSubmit={handleFindId}>
        <div className="find_input">
        <label>이메일
        <input type="email" title="이메일" maxLength={200} id="user_Email" className="find_item" onChange={userEmailChange}/></label>
        {userEmailError && <div className="find_msg_error">{userEmailError}</div>}
        </div>
        <div className="find_input">
        <label>전화번호
        <input type="tei" title="전화번호" maxLength={11} id="user_phone" className="find_item" onChange={userPhoneChange}/></label>
        {userPhoneError && <div className="find_msg_error">{userPhoneError}</div>}
        </div>
        <div className="find_btn_area">
        <button className="find_btn" disabled={!formValid}>아이디 찾기</button>
        </div>
        </form>
        </div>
        </div>
    )
}

export default FindId;