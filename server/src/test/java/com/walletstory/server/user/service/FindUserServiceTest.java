package com.walletstory.server.user.service;

import com.walletstory.server.entity.UserEntity;
import com.walletstory.server.exception.CustomException;
import com.walletstory.server.repository.UserRepository;
import com.walletstory.server.service.UserService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class FindUserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserService userService;

    @Test
    @DisplayName("이메일과 전화번호가 일치하면 사용자를 반환한다.")
    void emailAndTelEqualSuccess() {
        String userEmail = "wind123@naver.com";
        String userPhone = "01012345678";

        UserEntity expectedUser = UserEntity.builder()
                .userId("wind123")
                .userEmail(userEmail)
                .userPhone(userPhone)
                .build();

        when(userRepository.findByUserEmailAndUserPhone(
                userEmail,
                userPhone
        )).thenReturn(expectedUser);

        UserEntity result = userService.findByUserEmailAndUserPhone(
                userEmail,
                userPhone
        );

        assertThat(result).isNotNull();
        assertThat(result.getUserId()).isEqualTo("wind123");
        assertThat(result.getUserEmail()).isEqualTo(userEmail);
        assertThat(result.getUserPhone()).isEqualTo(userPhone);

        verify(userRepository, times(1)).findByUserEmailAndUserPhone(userEmail,userPhone);
    }

    @Test
    @DisplayName("일치하는 사용자가 없으면 예외가 발생한다.")
    void notEqualUserUnauthorized() {
        String userEmail = "wind1234@naver.com";
        String userPhone = "01023456789";

        when(userRepository.findByUserEmailAndUserPhone(
                userEmail,
                userPhone
        )).thenReturn(null);

        assertThatThrownBy(()-> userService.findByUserEmailAndUserPhone(
                userEmail,
                userPhone
        )).isInstanceOf(CustomException.class)
                .hasMessage("아이디를 찾을 수 없습니다.")
                .satisfies(exception ->
                        assertThat(((CustomException) exception).getStatus())
                                .isEqualTo(HttpStatus.NOT_FOUND));

        verify(userRepository,times(1))
                .findByUserEmailAndUserPhone(userEmail,userPhone);
    }

    @Test
    @DisplayName("회원 정보가 일치하면 임시 비밀번호를 생성하고 저장한다.")
    void createTemporaryPasswordSuccess() {
        UserEntity user = UserEntity.builder()
                .userId("wind123")
                .userEmail("wind123@naver.com")
                .userPw("oldPassword")
                .build();

        when(userRepository.findByUserIdAndUserEmail(
                "wind123",
                "wind123@naver.com"
        )).thenReturn(user);

        when(passwordEncoder.encode(anyString())).thenReturn("encoderPw");

        String temporaryPassword = userService.findByUserIdAndUserEmail(
                "wind123",
                "wind123@naver.com"
        );

        assertThat(temporaryPassword).hasSize(10);
        assertThat(temporaryPassword).containsPattern("[!@.#$%^&*]");
        assertThat(user.getUserPw()).isEqualTo("encoderPw");

        verify(passwordEncoder).encode(temporaryPassword);
        verify(userRepository).save(user);
    }

    @Test
    @DisplayName("회원 정보가 없으면 예외가 발생한다.")
    void notEqualUserPasswordFail() {
        when(userRepository.findByUserIdAndUserEmail(
                "wind123",
                "wind123@naver.com"
        )).thenReturn(null);

        assertThatThrownBy(() -> userService.findByUserIdAndUserEmail(
                "wind123",
                "wind123@naver.com"
        )).isInstanceOf(CustomException.class).hasMessage("회원정보를 찾을 수 없습니다.");

        verify(passwordEncoder, never()).encode(anyString());
        verify(userRepository, never()).save(any());
    }

}
